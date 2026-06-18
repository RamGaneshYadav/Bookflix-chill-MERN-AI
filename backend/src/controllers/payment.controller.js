const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Subscription = require('../models/Subscription');

exports.getAvailablePlans = async (req, res) => {
  const plans = await Subscription.find().lean();
  res.json({ plans });
};

exports.createCheckoutSession = async (req, res) => {
  const { planId } = req.body;
  const plan = await Subscription.findById(planId);
  if (!plan) return res.status(404).json({ message: 'Plan not found' });

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'subscription',
    line_items: [{ price: plan.stripePriceId, quantity: 1 }],
    customer_email: req.user.email,
    success_url: `${process.env.FRONTEND_URL}/subscription/success`,
    cancel_url: `${process.env.FRONTEND_URL}/subscription/cancel`,
    metadata: { userId: req.user.id, planId },
  });

  res.json({ url: session.url });
};

exports.handleWebhook = async (req, res) => {
  const signature = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    // handle subscription activation logic here
  }

  res.status(200).json({ received: true });
};
