from PIL import Image, ImageDraw, ImageFont
import os

output_dir = "c:\\Users\\Ram\\OneDrive\\Pictures\\Documents\\MERN-STACK\\new\\diagrams"

# Color scheme
TITLE_COLOR = (0, 51, 102)
ENTITY_FILL = (220, 240, 255)
ENTITY_BORDER = (0, 102, 204)
TEXT_COLOR = (0, 0, 0)
LINE_COLOR = (100, 100, 100)
ARROW_COLOR = (150, 0, 0)
BG_COLOR = (255, 255, 255)

def get_fonts():
    try:
        return {
            'title': ImageFont.truetype("arial.ttf", 28),
            'header': ImageFont.truetype("arial.ttf", 14),
            'text': ImageFont.truetype("arial.ttf", 10),
            'legend': ImageFont.truetype("arial.ttf", 9)
        }
    except:
        default = ImageFont.load_default()
        return {'title': default, 'header': default, 'text': default, 'legend': default}

fonts = get_fonts()

# ============================================================================
# 1. SYSTEM ARCHITECTURE DIAGRAM
# ============================================================================
def create_system_architecture():
    img = Image.new('RGB', (1400, 1000), color=BG_COLOR)
    draw = ImageDraw.Draw(img)
    
    draw.text((450, 15), "System Architecture - Bookflix & Chill", fill=TITLE_COLOR, font=fonts['title'])
    
    # Frontend Layer
    draw.rectangle([50, 100, 350, 200], outline=ENTITY_BORDER, fill=(255, 240, 200), width=2)
    draw.text((150, 125), "Frontend Layer", fill=TITLE_COLOR, font=fonts['header'])
    draw.text((60, 155), "React App", fill=TEXT_COLOR, font=fonts['text'])
    draw.text((60, 175), "Redux State", fill=TEXT_COLOR, font=fonts['text'])
    
    # API Layer
    draw.rectangle([450, 100, 750, 200], outline=ENTITY_BORDER, fill=(200, 255, 200), width=2)
    draw.text((550, 125), "API Layer", fill=TITLE_COLOR, font=fonts['header'])
    draw.text((460, 155), "Express Server", fill=TEXT_COLOR, font=fonts['text'])
    draw.text((460, 175), "Node.js", fill=TEXT_COLOR, font=fonts['text'])
    
    # Database
    draw.rectangle([850, 100, 1150, 200], outline=ENTITY_BORDER, fill=(255, 200, 200), width=2)
    draw.text((930, 125), "Database Layer", fill=TITLE_COLOR, font=fonts['header'])
    draw.text((860, 155), "MongoDB Atlas", fill=TEXT_COLOR, font=fonts['text'])
    draw.text((860, 175), "Collections", fill=TEXT_COLOR, font=fonts['text'])
    
    # Arrows
    draw.line([(350, 150), (450, 150)], fill=LINE_COLOR, width=2)
    draw.line([(750, 150), (850, 150)], fill=LINE_COLOR, width=2)
    
    # External Services
    draw.rectangle([50, 350, 350, 450], outline=ENTITY_BORDER, fill=(255, 220, 255), width=2)
    draw.text((120, 375), "Stripe", fill=TITLE_COLOR, font=fonts['header'])
    draw.text((60, 405), "Payment Processing", fill=TEXT_COLOR, font=fonts['text'])
    
    draw.rectangle([450, 350, 750, 450], outline=ENTITY_BORDER, fill=(255, 220, 255), width=2)
    draw.text((580, 375), "Cloudinary", fill=TITLE_COLOR, font=fonts['header'])
    draw.text((460, 405), "Image Storage", fill=TEXT_COLOR, font=fonts['text'])
    
    draw.rectangle([850, 350, 1150, 450], outline=ENTITY_BORDER, fill=(255, 220, 255), width=2)
    draw.text((920, 375), "Email Service", fill=TITLE_COLOR, font=fonts['header'])
    draw.text((860, 405), "SMTP/Gmail", fill=TEXT_COLOR, font=fonts['text'])
    
    # Connections from API to Services
    draw.line([(600, 200), (200, 350)], fill=LINE_COLOR, width=1)
    draw.line([(600, 200), (600, 350)], fill=LINE_COLOR, width=1)
    draw.line([(600, 200), (1000, 350)], fill=LINE_COLOR, width=1)
    
    # Flow information
    y_pos = 550
    draw.text((50, y_pos), "Data Flow:", fill=TITLE_COLOR, font=fonts['header'])
    flows = [
        "1. User interacts with React frontend",
        "2. Frontend sends API requests to Express server",
        "3. Express validates and processes requests",
        "4. MongoDB stores/retrieves data",
        "5. External services handle payments, storage, emails",
        "6. Response sent back to frontend for UI update"
    ]
    for i, flow in enumerate(flows):
        draw.text((50, y_pos + 35 + (i*25)), flow, fill=TEXT_COLOR, font=fonts['text'])
    
    img.save(os.path.join(output_dir, "SYSTEM_ARCHITECTURE.jpg"), 'JPEG', quality=95)
    print("✅ SYSTEM_ARCHITECTURE.jpg created")

# ============================================================================
# 2. USE CASE DIAGRAM
# ============================================================================
def create_use_case():
    img = Image.new('RGB', (1400, 1200), color=BG_COLOR)
    draw = ImageDraw.Draw(img)
    
    draw.text((400, 15), "Use Case Diagram - Bookflix & Chill", fill=TITLE_COLOR, font=fonts['title'])
    
    # Actors
    draw.ellipse([50, 150, 150, 250], outline=ENTITY_BORDER, fill=(255, 200, 200), width=2)
    draw.text((70, 190), "User", fill=TITLE_COLOR, font=fonts['header'])
    
    draw.ellipse([1200, 150, 1300, 250], outline=ENTITY_BORDER, fill=(200, 200, 255), width=2)
    draw.text((1220, 190), "Admin", fill=TITLE_COLOR, font=fonts['header'])
    
    draw.ellipse([625, 900, 775, 1000], outline=ENTITY_BORDER, fill=(200, 255, 200), width=2)
    draw.text((640, 940), "System", fill=TITLE_COLOR, font=fonts['header'])
    
    # Use Cases
    use_cases = [
        (300, 150, "Browse Books"),
        (300, 220, "Search Books"),
        (300, 290, "View Reviews"),
        (700, 150, "Login/Register"),
        (700, 220, "Checkout"),
        (700, 290, "View Orders"),
        (1000, 150, "Manage Books"),
        (1000, 220, "Manage Users"),
        (1000, 290, "View Analytics"),
    ]
    
    for x, y, text in use_cases:
        draw.ellipse([x, y, x+150, y+50], outline=LINE_COLOR, fill=ENTITY_FILL, width=1)
        draw.text((x+20, y+15), text, fill=TEXT_COLOR, font=fonts['text'])
    
    # Connections
    draw.line([(150, 200), (300, 175)], fill=LINE_COLOR, width=1)
    draw.line([(150, 200), (300, 245)], fill=LINE_COLOR, width=1)
    draw.line([(150, 200), (300, 315)], fill=LINE_COLOR, width=1)
    
    draw.line([(150, 200), (700, 175)], fill=LINE_COLOR, width=1)
    draw.line([(150, 200), (700, 245)], fill=LINE_COLOR, width=1)
    draw.line([(150, 200), (700, 315)], fill=LINE_COLOR, width=1)
    
    draw.line([(1200, 200), (1000, 175)], fill=LINE_COLOR, width=1)
    draw.line([(1200, 200), (1000, 245)], fill=LINE_COLOR, width=1)
    draw.line([(1200, 200), (1000, 315)], fill=LINE_COLOR, width=1)
    
    # Legend
    y_pos = 500
    draw.text((50, y_pos), "Key Use Cases:", fill=TITLE_COLOR, font=fonts['header'])
    use_case_list = [
        "User: Browse, Search, Review, Checkout, Pay, Track Orders",
        "Admin: Manage Books, Users, Orders, Payments, Reviews, Analytics",
        "System: Process Payments, Send Notifications, Update Recommendations"
    ]
    for i, uc in enumerate(use_case_list):
        draw.text((50, y_pos + 40 + (i*30)), uc, fill=TEXT_COLOR, font=fonts['text'])
    
    y_pos = 700
    draw.text((50, y_pos), "40+ Use Cases Across 8 Categories:", fill=TITLE_COLOR, font=fonts['header'])
    categories = [
        "1. Authentication (Register, Login, Logout, Reset Password)",
        "2. Browse & Search (View Books, Filter, Search, View Details)",
        "3. User Interaction (Write Reviews, Rate, Bookmark, Favorite)",
        "4. Shopping (Cart, Checkout, Coupon, Shipping)",
        "5. Payment (Process Payment, Confirmation, Invoice)",
        "6. Subscription (View Plans, Subscribe, Manage)",
        "7. Account (Profile, History, Downloads, Notifications)",
        "8. Admin Operations (All CRUD operations and reporting)"
    ]
    for i, cat in enumerate(categories):
        draw.text((50, y_pos + 40 + (i*25)), cat, fill=TEXT_COLOR, font=fonts['text'])
    
    img.save(os.path.join(output_dir, "USE_CASE_DIAGRAM.jpg"), 'JPEG', quality=95)
    print("✅ USE_CASE_DIAGRAM.jpg created")

# ============================================================================
# 3. FLOWCHART - USER FLOW
# ============================================================================
def create_flowchart_user():
    img = Image.new('RGB', (1400, 1000), color=BG_COLOR)
    draw = ImageDraw.Draw(img)
    
    draw.text((350, 15), "User Registration & Login Flow", fill=TITLE_COLOR, font=fonts['title'])
    
    y = 100
    steps = [
        "1. User visits /register page",
        "2. Fills registration form (Name, Email, Password)",
        "3. Selects User or Admin role",
        "4. If Admin: Enters admin code (ADMIN2024)",
        "5. Form validation check",
        "6. Password hashing with bcrypt",
        "7. Email verification sent",
        "8. User clicks verification link",
        "9. User verified ✓",
        "10. Redirect to /login",
        "11. Enter credentials (Email, Password)",
        "12. Backend validates credentials",
        "13. JWT token generated",
        "14. Token stored (Redux + LocalStorage)",
        "15. Redirect to Dashboard/Admin based on role",
        "16. Session persists across page reloads"
    ]
    
    colors = [
        (200, 255, 200),  # Success - green
        (220, 240, 255),  # Info - blue
        (255, 240, 200),  # Action - orange
        (255, 200, 200),  # Error - red
    ]
    
    for i, step in enumerate(steps):
        color_idx = (i % 4)
        y_pos = y + (i * 35)
        
        # Step box
        draw.rectangle([50, y_pos, 1350, y_pos+30], outline=ENTITY_BORDER, fill=colors[color_idx], width=1)
        draw.text((70, y_pos+7), step, fill=TEXT_COLOR, font=fonts['text'])
        
        # Arrow
        if i < len(steps) - 1:
            draw.line([(700, y_pos+30), (700, y_pos+35)], fill=ARROW_COLOR, width=2)
    
    img.save(os.path.join(output_dir, "FLOWCHART_REGISTRATION.jpg"), 'JPEG', quality=95)
    print("✅ FLOWCHART_REGISTRATION.jpg created")

# ============================================================================
# 4. CHECKOUT FLOW
# ============================================================================
def create_checkout_flow():
    img = Image.new('RGB', (1400, 900), color=BG_COLOR)
    draw = ImageDraw.Draw(img)
    
    draw.text((350, 15), "Shopping & Checkout Flow", fill=TITLE_COLOR, font=fonts['title'])
    
    y = 100
    steps = [
        "1. Browse and search books",
        "2. View book details & reviews",
        "3. Add book to cart",
        "4. Continue shopping or go to cart",
        "5. View cart items & calculate total",
        "6. Apply coupon code (optional)",
        "7. Proceed to checkout",
        "8. Enter/confirm shipping address",
        "9. Review order summary",
        "10. Click 'Pay Now' button",
        "11. Redirect to Stripe checkout",
        "12. User enters payment details",
        "13. Stripe processes payment",
        "14. Payment success/failure response",
        "15. Create order in database",
        "16. Send confirmation email",
        "17. Display order confirmation page"
    ]
    
    for i, step in enumerate(steps):
        y_pos = y + (i * 30)
        
        # Determine color based on step type
        if "error" in step.lower() or "fail" in step.lower():
            color = (255, 200, 200)
        elif "stripe" in step.lower() or "payment" in step.lower():
            color = (255, 240, 200)
        elif "success" in step.lower() or "confirm" in step.lower():
            color = (200, 255, 200)
        else:
            color = (220, 240, 255)
        
        # Step box
        draw.rectangle([50, y_pos, 1350, y_pos+28], outline=ENTITY_BORDER, fill=color, width=1)
        draw.text((70, y_pos+6), step, fill=TEXT_COLOR, font=fonts['text'])
        
        # Arrow
        if i < len(steps) - 1:
            draw.line([(700, y_pos+28), (700, y_pos+32)], fill=ARROW_COLOR, width=2)
    
    img.save(os.path.join(output_dir, "FLOWCHART_CHECKOUT.jpg"), 'JPEG', quality=95)
    print("✅ FLOWCHART_CHECKOUT.jpg created")

# ============================================================================
# 5. ADMIN FLOW
# ============================================================================
def create_admin_flow():
    img = Image.new('RGB', (1400, 1000), color=BG_COLOR)
    draw = ImageDraw.Draw(img)
    
    draw.text((350, 15), "Admin Dashboard & Management Flow", fill=TITLE_COLOR, font=fonts['title'])
    
    # Main components
    draw.rectangle([50, 100, 1350, 180], outline=ENTITY_BORDER, fill=(220, 240, 255), width=2)
    draw.text((600, 130), "Admin Dashboard", fill=TITLE_COLOR, font=fonts['header'])
    
    # Management modules
    modules = [
        (50, 250, "📚 Book Management\n• Add/Edit/Delete\n• Track Performance"),
        (280, 250, "👥 User Management\n• View Users\n• Ban/Delete\n• Analytics"),
        (510, 250, "📦 Order Management\n• View Orders\n• Update Status\n• Track Shipment"),
        (740, 250, "💳 Payment Management\n• Approve/Reject\n• View History\n• Analytics"),
        (970, 250, "⭐ Review Management\n• Publish/Delete\n• Moderation\n• Rating Tracking"),
        (50, 550, "🏷️ Categories\n• Add/Edit/Delete\n• Manage Hierarchy"),
        (280, 550, "🔔 Notifications\n• View Alerts\n• System Events\n• User Activity"),
        (510, 550, "📊 Analytics\n• Revenue Charts\n• User Stats\n• Top Books"),
        (740, 550, "⚙️ Settings\n• Configuration\n• System Settings"),
    ]
    
    for x, y, text in modules:
        draw.rectangle([x, y, x+220, y+120], outline=LINE_COLOR, fill=(255, 250, 240), width=1)
        draw.text((x+10, y+10), text, fill=TEXT_COLOR, font=fonts['text'])
        # Connection to dashboard
        draw.line([(x+110, 180), (x+110, 250)], fill=LINE_COLOR, width=1)
    
    draw.text((50, 850), "Admin Features:", fill=TITLE_COLOR, font=fonts['header'])
    features = [
        "• Real-time statistics (Users, Books, Orders, Revenue)",
        "• Recent activity tracking and alerts",
        "• Pending payments queue",
        "• Performance analytics and reports",
        "• Multi-role access control",
        "• Audit logging of all actions"
    ]
    for i, feature in enumerate(features):
        draw.text((50, 880 + (i*20)), feature, fill=TEXT_COLOR, font=fonts['text'])
    
    img.save(os.path.join(output_dir, "FLOWCHART_ADMIN.jpg"), 'JPEG', quality=95)
    print("✅ FLOWCHART_ADMIN.jpg created")

# ============================================================================
# 6. PAYMENT FLOW
# ============================================================================
def create_payment_flow():
    img = Image.new('RGB', (1400, 900), color=BG_COLOR)
    draw = ImageDraw.Draw(img)
    
    draw.text((350, 15), "Payment Processing Flow", fill=TITLE_COLOR, font=fonts['title'])
    
    y = 100
    steps = [
        "1. User initiates checkout",
        "2. Validate order items & address",
        "3. Calculate total amount",
        "4. Create Payment record (Status: pending)",
        "5. Create Stripe checkout session",
        "6. Redirect to Stripe payment page",
        "7. User enters card details",
        "8. Stripe authenticates card",
        "9. Card declined → Show error → Retry",
        "10. Card approved ✓",
        "11. Update Payment status: 'success'",
        "12. Create Order record",
        "13. Update User purchases",
        "14. Clear shopping cart",
        "15. Generate invoice PDF",
        "16. Send confirmation email",
        "17. Create notification",
        "18. Redirect to success page",
        "19. Display order confirmation"
    ]
    
    for i, step in enumerate(steps):
        y_pos = y + (i * 30)
        
        # Color coding
        if "error" in step.lower() or "declined" in step.lower():
            color = (255, 200, 200)
        elif "stripe" in step.lower() or "card" in step.lower():
            color = (255, 240, 200)
        elif "success" in step.lower() or "✓" in step:
            color = (200, 255, 200)
        else:
            color = (220, 240, 255)
        
        draw.rectangle([50, y_pos, 1350, y_pos+28], outline=ENTITY_BORDER, fill=color, width=1)
        draw.text((70, y_pos+6), step, fill=TEXT_COLOR, font=fonts['text'])
        
        if i < len(steps) - 1:
            draw.line([(700, y_pos+28), (700, y_pos+32)], fill=ARROW_COLOR, width=2)
    
    img.save(os.path.join(output_dir, "FLOWCHART_PAYMENT.jpg"), 'JPEG', quality=95)
    print("✅ FLOWCHART_PAYMENT.jpg created")

# ============================================================================
# Run all creators
# ============================================================================
if __name__ == "__main__":
    print("🎨 Generating all diagrams as JPG files...\n")
    
    create_system_architecture()
    create_use_case()
    create_flowchart_user()
    create_checkout_flow()
    create_admin_flow()
    create_payment_flow()
    
    print("\n✅ All diagrams created successfully!")
    print(f"\n📁 Saved to: {output_dir}")
