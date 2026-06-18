# Entity-Relationship (ER) Diagram

## Bookflix & Chill - Database Schema

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    USER ||--o{ REVIEW : writes
    USER ||--o{ NOTIFICATION : receives
    USER ||--o{ PAYMENT : makes
    USER ||--o{ BOOK : bookmarks
    USER ||--o{ BOOK : favorites
    USER ||--o{ BOOK : purchases
    USER ||--o{ BOOK : reads
    USER }o--|| SUBSCRIPTION : subscribes
    
    BOOK ||--o{ REVIEW : receives
    BOOK }o--|| AUTHOR : "written by"
    BOOK }o--|| CATEGORY : "belongs to"
    BOOK }o--o{ BOOK : recommendations
    
    ORDER ||--o{ ORDER_ITEM : contains
    ORDER_ITEM }o--|| BOOK : references
    
    AUTHOR ||--o{ BOOK : writes
    
    CATEGORY ||--o{ BOOK : contains
    
    PAYMENT ||--o{ SUBSCRIPTION : "for plan"
    
    USER {
        ObjectId _id
        string name
        string email
        string password
        string role
        boolean verified
        string provider
        string avatar
        string bio
        array preferences
        array bookmarks
        array favorites
        array cart
        array readingHistory
        array purchases
        ref subscription
        array notifications
        date createdAt
    }
    
    BOOK {
        ObjectId _id
        string title
        string synopsis
        string description
        string author
        array authors
        array categories
        string coverImage
        string pdfUrl
        array tags
        string language
        date publicationDate
        number pageCount
        number price
        number ratingAverage
        number ratingCount
        number likes
        number dislikes
        boolean featured
        boolean premium
        array recommendations
        date createdAt
    }
    
    ORDER {
        ObjectId _id
        ref user
        array items
        number totalAmount
        string currency
        string status
        object shippingAddress
        date createdAt
    }
    
    ORDER_ITEM {
        ref book
        number price
        number quantity
    }
    
    REVIEW {
        ObjectId _id
        ref user
        ref book
        number rating
        string title
        string comment
        boolean published
        date createdAt
    }
    
    AUTHOR {
        ObjectId _id
        string name
        string biography
        string photo
        array books
        date createdAt
    }
    
    CATEGORY {
        ObjectId _id
        string name
        string slug
        string description
        date createdAt
    }
    
    PAYMENT {
        ObjectId _id
        ref user
        number amount
        string currency
        string status
        string stripeSessionId
        ref subscription
        date createdAt
    }
    
    SUBSCRIPTION {
        ObjectId _id
        string planName
        string stripePriceId
        number price
        string currency
        string frequency
        array features
        date createdAt
    }
    
    NOTIFICATION {
        ObjectId _id
        ref user
        string title
        string message
        boolean read
        date createdAt
    }
```

## Relationship Summary

| Relationship | Type | Cardinality | Description |
|---|---|---|---|
| **User → Order** | One-to-Many (1:N) | User places multiple orders | User can have 0 or more orders |
| **User → Review** | One-to-Many (1:N) | User writes multiple reviews | User can write 0 or more reviews |
| **User → Book** | Many-to-Many (N:M) | User interacts with books | User can bookmark, favorite, purchase, read multiple books |
| **User → Notification** | One-to-Many (1:N) | User receives notifications | User gets 0 or more notifications |
| **User → Payment** | One-to-Many (1:N) | User makes payments | User can make 0 or more payments |
| **User → Subscription** | Many-to-One (N:1) | User subscribes to plan | User can have 0 or 1 subscription |
| **Book → Review** | One-to-Many (1:N) | Book receives reviews | Book can have 0 or more reviews |
| **Book → Author** | Many-to-Many (N:M) | Book has authors | Book can have 1 or more authors |
| **Book → Category** | Many-to-Many (N:M) | Book belongs to categories | Book can belong to 1 or more categories |
| **Book → Book** | Many-to-Many (N:M) | Book recommendations | Book can recommend 0 or more books |
| **Order → Book** | Many-to-Many (N:M) | Order contains books | Order contains 1 or more books via OrderItem |
| **Payment → Subscription** | Many-to-One (N:1) | Payment for plan | Payment is associated with 0 or 1 subscription |

## Collection Details

### User Collection
- **Primary Key**: `_id` (ObjectId)
- **Unique Fields**: `email`
- **Indexed Fields**: `email`
- **Key Attributes**:
  - Authentication: `password`, `provider`
  - Profile: `name`, `avatar`, `bio`
  - Preferences: `preferences.genres`, `preferences.authors`, `preferences.languages`
  - Relationships: `bookmarks`, `favorites`, `cart`, `readingHistory`, `purchases`, `subscription`
  - Support: `resetPasswordToken`, `verificationToken`

### Book Collection
- **Primary Key**: `_id` (ObjectId)
- **Indexed Fields**: `author`, `language`, `categories`
- **Text Indexes**: `title`, `synopsis`, `description`, `tags`
- **Key Attributes**:
  - Content: `title`, `synopsis`, `description`, `pdfUrl`, `coverImage`
  - Metadata: `language`, `publicationDate`, `pageCount`
  - Pricing: `price`, `priceINR`, `currency`
  - Ratings: `ratingAverage`, `ratingCount`
  - Engagement: `likes`, `dislikes`
  - Status: `featured`, `premium`

### Order Collection
- **Primary Key**: `_id` (ObjectId)
- **Key Attributes**:
  - Items: `items` (array of OrderItem subdocuments)
  - Financial: `totalAmount`, `currency`
  - Status: `status` (pending, completed, refunded)
  - Shipping: `shippingAddress`

### Review Collection
- **Primary Key**: `_id` (ObjectId)
- **Unique Constraint**: `{book, user}` - One review per user per book
- **Key Attributes**:
  - Rating: `rating` (1-5 scale)
  - Content: `title`, `comment`
  - Publishing: `published` (moderation flag)

### Payment Collection
- **Key Attributes**:
  - Financial: `amount`, `currency`
  - Status: `status` (pending, success, failed)
  - Integration: `stripeSessionId`

### Author Collection
- **Key Attributes**:
  - Profile: `name`, `biography`, `photo`
  - Relationships: `books` (array of Book references)

### Category Collection
- **Key Attributes**:
  - Naming: `name` (unique), `slug` (unique)
  - Description: `description`

### Subscription Collection
- **Key Attributes**:
  - Plan: `planName`, `frequency` (monthly, annual)
  - Pricing: `price`, `currency`
  - Integration: `stripePriceId`
  - Features: `features` (array)

### Notification Collection
- **Key Attributes**:
  - Content: `title`, `message`
  - Status: `read`

---

**Last Updated**: June 2026  
**Database**: MongoDB  
**ORM**: Mongoose
