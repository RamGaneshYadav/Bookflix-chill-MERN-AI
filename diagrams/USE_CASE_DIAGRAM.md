# Use Case Diagram - Bookflix & Chill

## System Actors
- **User**: Regular customer browsing and purchasing books
- **Admin**: Platform administrator managing content and users
- **System**: Automated payment processing and notifications

```mermaid
graph TB
    User((User))
    Admin((Admin))
    System((System))
    
    subgraph Authentication["Authentication"]
        A1["Register Account"]
        A2["Login"]
        A3["Logout"]
        A4["Reset Password"]
        A5["Email Verification"]
    end
    
    subgraph BrowseBooks["Browse & Search"]
        B1["View Books"]
        B2["Search Books"]
        B3["Filter by Category"]
        B4["View Book Details"]
        B5["View Ratings & Reviews"]
    end
    
    subgraph Interaction["User Interaction"]
        I1["Write Review"]
        I2["Rate Book"]
        I3["Bookmark Book"]
        I4["Add to Favorites"]
        I5["Add to Cart"]
    end
    
    subgraph Shopping["Shopping"]
        S1["View Cart"]
        S2["Checkout"]
        S3["Apply Coupon"]
        S4["Select Shipping"]
    end
    
    subgraph Payment["Payment"]
        P1["Process Payment"]
        P2["Payment Confirmation"]
        P3["Invoice Generation"]
    end
    
    subgraph Subscription["Subscription"]
        SB1["View Plans"]
        SB2["Subscribe to Plan"]
        SB3["Manage Subscription"]
        SB4["Cancel Subscription"]
    end
    
    subgraph Account["Account Management"]
        AC1["View Profile"]
        AC2["Edit Profile"]
        AC3["View Order History"]
        AC4["Download Books"]
        AC5["View Notifications"]
    end
    
    subgraph AdminManagement["Admin Management"]
        AD1["Manage Books"]
        AD2["Manage Users"]
        AD3["Manage Orders"]
        AD4["Manage Categories"]
        AD5["View Analytics"]
        AD6["Manage Payments"]
        AD7["Moderate Reviews"]
    end
    
    subgraph SystemTasks["System Tasks"]
        SYS1["Send Notifications"]
        SYS2["Process Refunds"]
        SYS3["Update Recommendations"]
        SYS4["Generate Reports"]
    end
    
    User -->|can do| A1
    User -->|can do| A2
    User -->|can do| A3
    User -->|can do| A4
    User -->|can do| A5
    
    User -->|can do| B1
    User -->|can do| B2
    User -->|can do| B3
    User -->|can do| B4
    User -->|can do| B5
    
    User -->|can do| I1
    User -->|can do| I2
    User -->|can do| I3
    User -->|can do| I4
    User -->|can do| I5
    
    User -->|can do| S1
    User -->|can do| S2
    User -->|can do| S3
    User -->|can do| S4
    
    User -->|initiates| P1
    System -->|processes| P1
    System -->|sends| P2
    System -->|generates| P3
    
    User -->|can do| SB1
    User -->|can do| SB2
    User -->|can do| SB3
    User -->|can do| SB4
    
    User -->|can do| AC1
    User -->|can do| AC2
    User -->|can do| AC3
    User -->|can do| AC4
    User -->|can do| AC5
    
    Admin -->|can do| AD1
    Admin -->|can do| AD2
    Admin -->|can do| AD3
    Admin -->|can do| AD4
    Admin -->|can do| AD5
    Admin -->|can do| AD6
    Admin -->|can do| AD7
    
    System -->|sends| SYS1
    System -->|processes| SYS2
    System -->|updates| SYS3
    System -->|generates| SYS4
    
    style Authentication fill:#e1f5ff
    style BrowseBooks fill:#f3e5f5
    style Interaction fill:#fce4ec
    style Shopping fill:#fff3e0
    style Payment fill:#e8f5e9
    style Subscription fill:#f1f8e9
    style Account fill:#ede7f6
    style AdminManagement fill:#ffebee
    style SystemTasks fill:#eceff1
```

## Detailed Use Cases

### 1. Authentication Use Cases
| Use Case | Actor | Description |
|----------|-------|-------------|
| Register Account | User | User creates new account with email and password |
| Login | User | User logs in with credentials |
| Logout | User | User ends session |
| Reset Password | User | User resets forgotten password via email |
| Email Verification | User | User verifies email address |

### 2. Browse & Search Use Cases
| Use Case | Actor | Description |
|----------|-------|-------------|
| View Books | User | Browse all available books |
| Search Books | User | Search books by title, author, ISBN |
| Filter by Category | User | Filter books by category/genre |
| View Book Details | User | View detailed information about a book |
| View Ratings | User | See average rating and review count |

### 3. User Interaction Use Cases
| Use Case | Actor | Description |
|----------|-------|-------------|
| Write Review | User | Submit book review with rating |
| Rate Book | User | Leave rating (1-5 stars) |
| Bookmark Book | User | Save book for later |
| Add to Favorites | User | Mark book as favorite |
| Add to Cart | User | Add book to shopping cart |

### 4. Shopping Use Cases
| Use Case | Actor | Description |
|----------|-------|-------------|
| View Cart | User | Review items in cart |
| Checkout | User | Proceed to payment |
| Apply Coupon | User | Apply discount code |
| Select Shipping | User | Choose shipping address/method |

### 5. Payment Use Cases
| Use Case | Actor | Description |
|----------|-------|-------------|
| Process Payment | User/System | Initiate and process payment via Stripe |
| Payment Confirmation | System | Send payment confirmation email |
| Invoice Generation | System | Generate and send invoice |

### 6. Subscription Use Cases
| Use Case | Actor | Description |
|----------|-------|-------------|
| View Plans | User | Browse subscription plans |
| Subscribe to Plan | User | Select and activate subscription |
| Manage Subscription | User | View/update subscription details |
| Cancel Subscription | User | Cancel active subscription |

### 7. Account Management Use Cases
| Use Case | Actor | Description |
|----------|-------|-------------|
| View Profile | User | View user profile information |
| Edit Profile | User | Update profile details |
| View Order History | User | Browse past orders |
| Download Books | User | Download purchased books |
| View Notifications | User | Check system notifications |

### 8. Admin Management Use Cases
| Use Case | Actor | Description |
|----------|-------|-------------|
| Manage Books | Admin | Add, edit, delete books |
| Manage Users | Admin | View and manage user accounts |
| Manage Orders | Admin | Track and update order status |
| Manage Categories | Admin | Create/edit book categories |
| View Analytics | Admin | Access dashboard analytics |
| Manage Payments | Admin | Approve/reject payments |
| Moderate Reviews | Admin | Approve/reject reviews |

### 9. System Task Use Cases
| Use Case | Actor | Description |
|----------|-------|-------------|
| Send Notifications | System | Send alerts and updates to users |
| Process Refunds | System | Automatic refund processing |
| Update Recommendations | System | Generate personalized recommendations |
| Generate Reports | System | Create system/analytics reports |

---

**Last Updated**: June 2026  
**System**: Bookflix & Chill Platform
