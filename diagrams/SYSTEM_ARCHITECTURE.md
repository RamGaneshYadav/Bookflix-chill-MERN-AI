# System Architecture Diagram

## High-Level System Architecture

```mermaid
flowchart LR
    Client["🖥️ React Frontend<br/>Browser"]
    API["🔧 Express API<br/>Node.js"]
    DB["🗄️ MongoDB Atlas<br/>Database"]
    Payment["💳 Stripe Payment<br/>Gateway"]
    Storage["☁️ Cloudinary<br/>File Storage"]
    Email["📧 Email Service<br/>SMTP"]
    
    Client -->|HTTP/HTTPS<br/>REST API| API
    API -->|CRUD Operations<br/>Mongoose| DB
    API -->|Payment Processing<br/>Webhook| Payment
    API -->|Upload/Delete<br/>Images| Storage
    API -->|Send Emails<br/>Transactional| Email
    
    Client -->|JWT Token<br/>Authorization| API
    Payment -->|Payment Status<br/>Callback| API
    
    style Client fill:#4FC3F7
    style API fill:#66BB6A
    style DB fill:#FFA726
    style Payment fill:#AB47BC
    style Storage fill:#EC407A
    style Email fill:#29B6F6
```

## Detailed System Components

```mermaid
graph TB
    subgraph Frontend["Frontend Layer (React)"]
        F1["Pages<br/>Home, Books, Cart,<br/>Auth, Admin"]
        F2["Components<br/>UI, Forms,<br/>Navigation"]
        F3["State<br/>Redux Toolkit<br/>JWT Token"]
        F4["Services<br/>API Client<br/>Axios"]
    end
    
    subgraph Middleware["Middleware Layer"]
        M1["Authentication<br/>JWT Verification"]
        M2["Authorization<br/>Role-based Access"]
        M3["Validation<br/>Input Sanitization"]
        M4["Error Handling<br/>Custom Errors"]
        M5["Rate Limiting<br/>API Protection"]
    end
    
    subgraph Backend["Backend Layer (Node.js/Express)"]
        B1["Controllers<br/>Business Logic"]
        B2["Routes<br/>API Endpoints"]
        B3["Models<br/>Mongoose Schemas"]
        B4["Services<br/>Email, Payment"]
    end
    
    subgraph Database["Data Layer (MongoDB)"]
        D1["Users<br/>Authentication,<br/>Profile"]
        D2["Books<br/>Catalog,<br/>Metadata"]
        D3["Orders<br/>Purchases,<br/>Items"]
        D4["Payments<br/>Transaction<br/>History"]
        D5["Reviews<br/>Ratings,<br/>Comments"]
        D6["Subscriptions<br/>Plans,<br/>Billing"]
    end
    
    subgraph External["External Services"]
        E1["Stripe<br/>Payment<br/>Processing"]
        E2["Cloudinary<br/>Image<br/>Storage"]
        E3["Gmail/SMTP<br/>Email<br/>Service"]
    end
    
    F1 --> F4
    F2 --> F3
    F3 --> F4
    F4 -->|REST API| M1
    
    M1 --> M2
    M2 --> M3
    M3 --> M4
    M4 --> M5
    M5 --> B2
    
    B2 --> B1
    B1 --> B3
    B1 --> B4
    B4 --> E1
    B4 --> E2
    B4 --> E3
    
    B3 --> D1
    B3 --> D2
    B3 --> D3
    B3 --> D4
    B3 --> D5
    B3 --> D6
    
    style Frontend fill:#E3F2FD
    style Middleware fill:#F3E5F5
    style Backend fill:#E8F5E9
    style Database fill:#FFF3E0
    style External fill:#FCE4EC
```

## Data Flow Architecture

```mermaid
flowchart TD
    subgraph Client["Client Side"]
        B1["User Action<br/>Click, Type, Submit"]
        B2["React Component<br/>Update State"]
        B3["API Request<br/>Axios Call"]
    end
    
    subgraph Server["Server Side"]
        S1["Request Arrives<br/>Express Router"]
        S2["Middleware Chain<br/>Auth, Validate"]
        S3["Controller Logic<br/>Process Request"]
        S4["Model Query<br/>Database Operation"]
    end
    
    subgraph Database["Database"]
        D1["MongoDB<br/>Read/Write/Update"]
    end
    
    subgraph Response["Response Pipeline"]
        R1["Format Response<br/>API Response Object"]
        R2["Send to Client<br/>JSON Data"]
        R3["React Updates UI<br/>Re-render Component"]
        R4["User Sees Changes"]
    end
    
    B1 --> B2
    B2 --> B3
    B3 -->|HTTP POST/GET| S1
    S1 --> S2
    S2 -->|Check Auth & Role| S3
    S3 -->|Query Data| S4
    S4 -->|CRUD Operation| D1
    D1 -->|Return Data| S4
    S4 --> R1
    R1 --> R2
    R2 -->|HTTP 200/400/500| B3
    B3 --> R3
    R3 --> R4
    
    style B1 fill:#BBDEFB
    style S1 fill:#C8E6C9
    style D1 fill:#FFE0B2
    style R4 fill:#F8BBD0
```

## Authentication & Authorization Flow

```mermaid
flowchart TD
    Start([User Request]) --> Check{"JWT Token<br/>Present?"}
    
    Check -->|No| Deny1["401 Unauthorized<br/>Redirect to Login"]
    Check -->|Yes| Verify["Verify JWT<br/>Signature & Expiry"]
    
    Verify -->|Invalid| Deny2["401 Invalid Token<br/>Request New Login"]
    Verify -->|Expired| Deny3["401 Token Expired<br/>Request Refresh"]
    Verify -->|Valid| Extract["Extract User ID<br/>& Role from Token"]
    
    Extract --> CheckRole{"User Role<br/>Authorized?"}
    CheckRole -->|User Role OK| AllowUser["Allow Access<br/>Proceed to Handler"]
    CheckRole -->|Admin Only| CheckAdmin{"Role =<br/>Admin?"}
    
    CheckAdmin -->|No| Deny4["403 Forbidden<br/>Admin Access Required"]
    CheckAdmin -->|Yes| AllowAdmin["Allow Access<br/>Proceed to Handler"]
    
    AllowUser --> Execute["Execute Controller<br/>Logic"]
    AllowAdmin --> Execute
    Execute --> End([Request Complete])
    
    Deny1 --> Err([Return Error])
    Deny2 --> Err
    Deny3 --> Err
    Deny4 --> Err
    
    style Start fill:#90EE90
    style End fill:#90EE90
    style Execute fill:#FFD700
    style AllowUser fill:#87CEEB
    style AllowAdmin fill:#87CEEB
```

---

**Last Updated**: June 2026  
**Technology Stack**: MERN (MongoDB, Express, React, Node.js)  
**Deployment**: Docker Containerized with Docker Compose
