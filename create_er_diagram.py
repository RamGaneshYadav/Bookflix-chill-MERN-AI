from PIL import Image, ImageDraw, ImageFont
import os

# Create image
width = 1600
height = 1000
img = Image.new('RGB', (width, height), color='white')
draw = ImageDraw.Draw(img)

# Colors
title_color = (0, 0, 0)
entity_fill = (220, 240, 255)
entity_border = (0, 0, 255)
text_color = (0, 0, 0)
line_color = (100, 100, 100)
arrow_color = (150, 0, 0)

# Try to use fonts
try:
    title_font = ImageFont.truetype("arial.ttf", 26)
    entity_font = ImageFont.truetype("arial.ttf", 13)
    text_font = ImageFont.truetype("arial.ttf", 10)
    legend_font = ImageFont.truetype("arial.ttf", 9)
except:
    title_font = ImageFont.load_default()
    entity_font = ImageFont.load_default()
    text_font = ImageFont.load_default()
    legend_font = ImageFont.load_default()

def draw_entity_box(x, y, w, h, title, attrs):
    """Draw entity rectangle with attributes"""
    # Border
    draw.rectangle([x, y, x+w, y+h], outline=entity_border, fill=entity_fill, width=2)
    # Title
    draw.text((x+5, y+3), title, fill=text_color, font=entity_font)
    # Separator
    draw.line([(x, y+20), (x+w, y+20)], fill=entity_border, width=1)
    # Attributes
    ay = y + 25
    for attr in attrs:
        if ay < y + h - 5:
            draw.text((x+3, ay), attr, fill=text_color, font=text_font)
            ay += 15

def draw_line(x1, y1, x2, y2, label="", color=line_color):
    """Draw connection line"""
    draw.line([(x1, y1), (x2, y2)], fill=color, width=1)
    if label:
        mx, my = (x1+x2)//2, (y1+y2)//2
        draw.text((mx+2, my-5), label, fill=arrow_color, font=text_font)

# Title
draw.text((450, 15), "Bookflix & Chill - ER Diagram", fill=title_color, font=title_font)

# Row 1 - Main Entities
user_attrs = ["_id (PK)", "name", "email (UNQ)", "password", "role", "avatar", "subscription (FK)"]
book_attrs = ["_id (PK)", "title", "synopsis", "author", "price", "rating", "featured", "premium"]
order_attrs = ["_id (PK)", "user (FK)", "items", "totalAmount", "currency", "status"]
review_attrs = ["_id (PK)", "user (FK)", "book (FK)", "rating", "title", "comment"]

draw_entity_box(30, 70, 130, 180, "USER", user_attrs)
draw_entity_box(200, 70, 130, 180, "BOOK", book_attrs)
draw_entity_box(370, 70, 130, 180, "ORDER", order_attrs)
draw_entity_box(540, 70, 130, 180, "REVIEW", review_attrs)

# Row 2 - Supporting Entities
author_attrs = ["_id (PK)", "name", "biography", "photo"]
category_attrs = ["_id (PK)", "name (UNQ)", "slug (UNQ)", "description"]
payment_attrs = ["_id (PK)", "user (FK)", "amount", "status", "subscription (FK)"]
subscription_attrs = ["_id (PK)", "planName", "price", "frequency", "features"]
notification_attrs = ["_id (PK)", "user (FK)", "title", "message", "read"]

draw_entity_box(30, 320, 130, 140, "AUTHOR", author_attrs)
draw_entity_box(200, 320, 130, 140, "CATEGORY", category_attrs)
draw_entity_box(370, 320, 130, 140, "PAYMENT", payment_attrs)
draw_entity_box(540, 320, 130, 140, "SUBSCRIPTION", subscription_attrs)
draw_entity_box(710, 320, 130, 140, "NOTIFICATION", notification_attrs)

# Draw relationships
# User -> Order
draw_line(160, 120, 370, 120, "places (1:N)")
# Order -> Book
draw_line(330, 110, 370, 110, "contains (N:M)")
# Book -> Review
draw_line(330, 160, 370, 160, "receives (1:N)")
# User -> Review
draw_line(160, 140, 370, 140, "writes (1:N)")

# Book -> Author
draw_line(265, 250, 95, 320, "")
# Book -> Category
draw_line(265, 250, 265, 320, "")
# User -> Subscription
draw_line(95, 250, 575, 250, "")
draw_line(575, 250, 575, 320, "subscribes (N:1)")
# User -> Payment
draw_line(160, 220, 435, 320, "makes (1:N)")
# Payment -> Subscription
draw_line(500, 340, 540, 340, "for (N:1)")
# User -> Notification
draw_line(160, 130, 710, 340, "receives (1:N)")

# Legend
legend_y = 540
draw.text((30, legend_y), "Legend:", fill=title_color, font=entity_font)
legend_items = [
    "PK = Primary Key  |  FK = Foreign Key  |  UNQ = Unique Field",
    "1:N = One-to-Many  |  N:M = Many-to-Many  |  N:1 = Many-to-One"
]
for i, item in enumerate(legend_items):
    draw.text((30, legend_y+25+(i*18)), item, fill=text_color, font=legend_font)

# Relationship Details
rel_y = 600
draw.text((30, rel_y), "Key Relationships:", fill=title_color, font=entity_font)
relationships = [
    "• User → Order (1:N): User places multiple orders",
    "• User → Review (1:N): User writes multiple reviews",
    "• Book → Review (1:N): Book receives multiple reviews",
    "• Book → Author (N:M): Book has multiple authors",
    "• Book → Category (N:M): Book belongs to multiple categories",
    "• User → Subscription (N:1): User subscribes to one plan",
    "• User → Payment (1:N): User makes multiple payments",
    "• Payment → Subscription (N:1): Payment for one subscription",
    "• Order → Book (N:M): Order contains multiple books",
    "• User → Notification (1:N): User receives notifications"
]
for i, rel in enumerate(relationships):
    if rel_y + 25 + (i*15) < height - 10:
        draw.text((30, rel_y+25+(i*15)), rel, fill=text_color, font=legend_font)

# Save
output_path = "c:\\Users\\Ram\\OneDrive\\Pictures\\Documents\\MERN-STACK\\new\\diagrams\\ER_DIAGRAM.jpg"
os.makedirs(os.path.dirname(output_path), exist_ok=True)
img.save(output_path, 'JPEG', quality=95)
print(f"✅ ER Diagram created: {output_path}")
