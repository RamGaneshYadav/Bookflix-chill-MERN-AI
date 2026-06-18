#!/usr/bin/env python3
"""
Admin ER Diagram Generator
Creates an Entity Relationship Diagram for Admin functionalities in JPG format
"""

import os
try:
    from graphviz import Digraph
    HAS_GRAPHVIZ = True
except ImportError:
    HAS_GRAPHVIZ = False
    print("⚠️  graphviz-python not installed. Install with: pip install graphviz")

def create_admin_er_diagram():
    """Create an admin ER diagram using graphviz"""
    
    if not HAS_GRAPHVIZ:
        print("❌ graphviz library not available. Installing...")
        os.system("pip install graphviz")
        from graphviz import Digraph
    
    # Create diagram
    dot = Digraph(comment='Admin ER Diagram', format='jpg')
    dot.attr(rankdir='TB', splines='ortho')
    dot.attr('node', shape='record', style='filled', fillcolor='#E8F5E9')
    dot.attr('graph', bgcolor='#FFFFFF', fontname='Arial', fontsize='10')
    
    # Define entities with attributes
    
    # Admin User Entity
    dot.node('AdminUser', '''AdminUser|
    ✓ _id: ObjectId|
    ✓ name: String|
    ✓ email: String (unique)|
    ✓ password: String (hashed)|
    ✓ role: String (admin)|
    ✓ permissions: [String]|
    ✓ isActive: Boolean|
    ✓ createdAt: Date|
    ✓ updatedAt: Date''', fillcolor='#C8E6C9')
    
    # User Entity
    dot.node('User', '''User|
    ✓ _id: ObjectId|
    ✓ name: String|
    ✓ email: String (unique)|
    ✓ password: String|
    ✓ role: String|
    ✓ phone: String|
    ✓ avatar: String|
    ✓ isActive: Boolean|
    ✓ createdAt: Date''', fillcolor='#BBDEFB')
    
    # Book Entity
    dot.node('Book', '''Book|
    ✓ _id: ObjectId|
    ✓ title: String|
    ✓ author: ObjectId (ref)|
    ✓ category: ObjectId (ref)|
    ✓ description: String|
    ✓ price: Number|
    ✓ coverImage: String|
    ✓ isbn: String|
    ✓ publication_date: Date''', fillcolor='#FFF9C4')
    
    # Category Entity
    dot.node('Category', '''Category|
    ✓ _id: ObjectId|
    ✓ name: String|
    ✓ description: String|
    ✓ icon: String|
    ✓ createdAt: Date''', fillcolor='#F8BBD0')
    
    # Author Entity
    dot.node('Author', '''Author|
    ✓ _id: ObjectId|
    ✓ name: String|
    ✓ bio: String|
    ✓ email: String|
    ✓ country: String|
    ✓ image: String''', fillcolor='#B2DFDB')
    
    # Order Entity
    dot.node('Order', '''Order|
    ✓ _id: ObjectId|
    ✓ userId: ObjectId (ref)|
    ✓ items: [BookId]|
    ✓ totalPrice: Number|
    ✓ status: String|
    ✓ orderDate: Date|
    ✓ deliveryDate: Date''', fillcolor='#FFE0B2')
    
    # Payment Entity
    dot.node('Payment', '''Payment|
    ✓ _id: ObjectId|
    ✓ orderId: ObjectId (ref)|
    ✓ userId: ObjectId (ref)|
    ✓ amount: Number|
    ✓ method: String|
    ✓ status: String|
    ✓ transactionId: String|
    ✓ paymentDate: Date''', fillcolor='#FFCCBC')
    
    # Review Entity
    dot.node('Review', '''Review|
    ✓ _id: ObjectId|
    ✓ bookId: ObjectId (ref)|
    ✓ userId: ObjectId (ref)|
    ✓ rating: Number|
    ✓ comment: String|
    ✓ createdAt: Date|
    ✓ updatedAt: Date''', fillcolor='#E1BEE7')
    
    # Subscription Entity
    dot.node('Subscription', '''Subscription|
    ✓ _id: ObjectId|
    ✓ userId: ObjectId (ref)|
    ✓ plan: String|
    ✓ startDate: Date|
    ✓ endDate: Date|
    ✓ status: String|
    ✓ price: Number''', fillcolor='#C5CAE9')
    
    # Notification Entity
    dot.node('Notification', '''Notification|
    ✓ _id: ObjectId|
    ✓ userId: ObjectId (ref)|
    ✓ title: String|
    ✓ message: String|
    ✓ type: String|
    ✓ isRead: Boolean|
    ✓ createdAt: Date''', fillcolor='#D1C4E9')
    
    # Define relationships
    relationships = [
        ('AdminUser', 'User', 'manages'),
        ('AdminUser', 'Book', 'manages'),
        ('AdminUser', 'Category', 'manages'),
        ('AdminUser', 'Order', 'views'),
        ('AdminUser', 'Payment', 'tracks'),
        ('AdminUser', 'Review', 'monitors'),
        ('AdminUser', 'Notification', 'sends'),
        ('User', 'Order', 'places'),
        ('User', 'Review', 'writes'),
        ('User', 'Subscription', 'subscribes'),
        ('User', 'Notification', 'receives'),
        ('Book', 'Author', 'writtenBy'),
        ('Book', 'Category', 'belongsTo'),
        ('Book', 'Review', 'hasReviews'),
        ('Order', 'Book', 'contains'),
        ('Order', 'Payment', 'hasPayment'),
        ('Payment', 'User', 'paidBy'),
    ]
    
    for source, target, label in relationships:
        dot.edge(source, target, label=label, color='#424242', fontsize='8')
    
    # Create diagrams directory if not exists
    os.makedirs('diagrams', exist_ok=True)
    
    # Save diagram
    output_path = 'diagrams/admin_er_diagram'
    try:
        dot.render(output_path, cleanup=True)
        print(f"✅ Admin ER Diagram created successfully!")
        print(f"📁 Saved to: {output_path}.jpg")
        return True
    except Exception as e:
        print(f"❌ Error creating diagram: {e}")
        return False

if __name__ == '__main__':
    print("🔄 Creating Admin ER Diagram...")
    create_admin_er_diagram()
