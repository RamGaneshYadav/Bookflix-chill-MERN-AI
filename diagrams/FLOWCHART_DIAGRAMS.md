
# Flowchart Diagrams - Bookflix & Chill

## 1. User Registration & Authentication Flow

```mermaid
flowchart TD
    Start([User Starts]) --> Navigate["Navigate to /register"]
    Navigate --> FillForm["Fill Registration Form<br/>Name, Email, Password"]
    FillForm --> SelectRole{"Select Account Type"}
    
    SelectRole -->|User| UserRole["Role = 'user'"]
    SelectRole -->|Admin| AdminRole["Enter Admin Code"]
    
    AdminRole --> CheckCode{"Code = ADMIN2024?"}
    CheckCode -->|No| AdminError["Show Error"]
    AdminError --> FillForm
    CheckCode -->|Yes| ValidateForm
    
    UserRole --> ValidateForm["Validate Form<br/>Email format, Password strength"]
    ValidateForm --> ValidCheck{"Valid?"}
    ValidCheck -->|No| ShowError["Display Error Message"]
    ShowError --> FillForm
    
    ValidCheck -->|Yes| HashPassword["Hash Password<br/>using bcrypt"]
    HashPassword --> CheckEmail{"Email Already<br/>Exists?"}
    
    CheckEmail -->|Yes| EmailExists["Show Error:<br/>Email in use"]
    EmailExists --> FillForm
    
    CheckEmail -->|No| CreateUser["Create User in<br/>MongoDB"]
    CreateUser --> SendEmail["Send Verification<br/>Email"]
    SendEmail --> ShowMessage["Show: Check<br/>Your Email"]
    ShowMessage --> WaitVerify["Wait for Email<br/>Verification"]
    
    WaitVerify --> VerifyEmail{"User Clicks<br/>Verification Link?"}
    VerifyEmail -->|No| Timeout["Token Expires<br/>after 24h"]
    Timeout --> RequestNew["Request New Link"]
    
    VerifyEmail -->|Yes| UpdateUser["Mark User<br/>as Verified"]
    RequestNew --> SendEmail
    
    UpdateUser --> Redirect["Redirect to<br/>/admin-login or /login"]
    Redirect --> End([Registration Complete])
    
    style Start fill:#90EE90
    style End fill:#90EE90
    style CreateUser fill:#87CEEB
    style CheckCode fill:#FFB6C1
    style HashPassword fill:#FFD700
```

## 2. User Login Flow

```mermaid
flowchart TD
    Start([User Visits /login]) --> Navigate["Navigate to Login Page"]
    Navigate --> EnterCreds["Enter Email & Password"]
    EnterCreds --> Click["Click 'Sign In'"]
    Click --> Validate{"Validate<br/>Inputs?"}
    
    Validate -->|Invalid| Error1["Show Error:<br/>Invalid Format"]
    Error1 --> EnterCreds
    
    Validate -->|Valid| CheckEmail{"Email<br/>Exists?"}
    CheckEmail -->|No| Error2["Show Error:<br/>User Not Found"]
    Error2 --> EnterCreds
    
    CheckEmail -->|Yes| CheckVerified{"User<br/>Verified?"}
    CheckVerified -->|No| Error3["Show Error:<br/>Email Not Verified"]
    Error3 --> EnterCreds
    
    CheckVerified -->|Yes| HashInput["Hash Entered<br/>Password"]
    HashInput --> ComparePass{"Password<br/>Match?"}
    
    ComparePass -->|No| Error4["Show Error:<br/>Invalid Password"]
    Error4 --> EnterCreds
    
    ComparePass -->|Yes| GenerateJWT["Generate JWT Token"]
    GenerateJWT --> CheckRole{"User Role =<br/>Admin?"}
    
    CheckRole -->|User| StoreToken1["Store Token in<br/>Redux + LocalStorage"]
    StoreToken1 --> Redirect1["Redirect to<br/>/home"]
    
    CheckRole -->|Admin| StoreToken2["Store Token in<br/>Redux + LocalStorage"]
    StoreToken2 --> Redirect2["Redirect to<br/>/admin Dashboard"]
    
    Redirect1 --> End1([Login Complete])
    Redirect2 --> End2([Admin Login Complete])
    
    style Start fill:#90EE90
    style End1 fill:#90EE90
    style End2 fill:#90EE90
    style GenerateJWT fill:#FFD700
    style ComparePass fill:#FFB6C1
```

## 3. Book Browsing & Purchasing Flow

```mermaid
flowchart TD
    Start([User on Homepage]) --> Browse["Browse Books"]
    Browse --> Search{"Search or<br/>Filter?"}
    
    Search -->|Browse| ViewAll["View All Books<br/>with Pagination"]
    Search -->|Search| SearchBox["Enter Search Term"]
    Search -->|Filter| Filter["Select Category/<br/>Author/Language"]
    
    SearchBox --> Results["Display Search<br/>Results"]
    Filter --> Results
    ViewAll --> Results
    
    Results --> ClickBook["Click Book Card"]
    ClickBook --> Detail["View Book Details Page<br/>Title, Author, Description,<br/>Price, Rating, Reviews"]
    
    Detail --> Decision{"Action?"}
    Decision -->|Read Reviews| Reviews["Display All Reviews<br/>from Users"]
    Reviews --> Back["Back to Book"]
    Back --> Detail
    
    Decision -->|Bookmark| Bookmark["Add to Bookmarks<br/>Save in User.bookmarks"]
    Bookmark --> Detail
    
    Decision -->|Write Review| WriteReview["Write Review<br/>Rating + Comment"]
    WriteReview --> Post["Post Review<br/>Save to MongoDB"]
    Post --> Detail
    
    Decision -->|Add to Cart| AddCart["Add Book to Cart<br/>Update User.cart"]
    AddCart --> MoreBooks{"Buy More<br/>Books?"}
    MoreBooks -->|Yes| Browse
    MoreBooks -->|No| GoCart["Go to Cart"]
    
    GoCart --> ViewCart["View Cart<br/>List Items,<br/>Total Price"]
    ViewCart --> CartAction{"Action?"}
    
    CartAction -->|Continue Shopping| Browse
    CartAction -->|Remove Item| Remove["Remove from Cart"]
    Remove --> ViewCart
    
    CartAction -->|Checkout| Checkout["Proceed to Checkout"]
    Checkout --> Address["Enter Shipping<br/>Address"]
    Address --> Coupon["Apply Coupon<br/>Code Optional"]
    Coupon --> Review["Review Order<br/>Items, Total,<br/>Shipping"]
    
    Review --> Payment["Click 'Pay Now'"]
    Payment --> Stripe["Redirect to Stripe<br/>Payment Gateway"]
    Stripe --> PaymentStatus{"Payment<br/>Success?"}
    
    PaymentStatus -->|Failed| PayError["Show Error:<br/>Payment Failed"]
    PayError --> Payment
    
    PaymentStatus -->|Success| CreateOrder["Create Order<br/>in MongoDB"]
    CreateOrder --> UpdateUser["Update User<br/>Purchases,<br/>Remove Cart Items"]
    
    UpdateUser --> SendEmail["Send Confirmation<br/>Email + Invoice"]
    SendEmail --> Redirect["Redirect to<br/>Order Confirmation"]
    Redirect --> End([Purchase Complete])
    
    style Start fill:#90EE90
    style End fill:#90EE90
    style Stripe fill:#FFD700
    style CreateOrder fill:#87CEEB
    style Detail fill:#FFB6C1
```

## 4. Admin Dashboard Flow

```mermaid
flowchart TD
    Start([Admin Login Success]) --> Dashboard["Admin Dashboard<br/>/admin"]
    Dashboard --> View{"View/Manage<br/>What?"}
    
    View -->|Overview| Stats["View Statistics<br/>Total Users, Books,<br/>Orders, Revenue"]
    Stats --> Analytics["View Analytics<br/>Charts & Graphs"]
    Analytics --> Dashboard
    
    View -->|Books| BookMgmt["Book Management<br/>Page"]
    BookMgmt --> BookAction{"Action?"}
    BookAction -->|View All| ListBooks["List All Books<br/>with Pagination"]
    BookAction -->|Add| NewBook["Add New Book<br/>Form"]
    BookAction -->|Edit| EditBook["Select & Edit<br/>Book Details"]
    BookAction -->|Delete| DeleteBook["Confirm & Delete<br/>Book"]
    ListBooks --> BookMgmt
    NewBook --> SaveBook["Save to MongoDB"]
    SaveBook --> BookMgmt
    EditBook --> UpdateBook["Update in<br/>MongoDB"]
    UpdateBook --> BookMgmt
    DeleteBook --> RemoveBook["Remove from<br/>MongoDB"]
    RemoveBook --> BookMgmt
    
    View -->|Users| UserMgmt["User Management<br/>Page"]
    UserMgmt --> UserAction{"Action?"}
    UserAction -->|View All| ListUsers["List All Users<br/>with Details"]
    UserAction -->|Search| SearchUser["Search User<br/>by Email/Name"]
    UserAction -->|Ban| BanUser["Disable User<br/>Account"]
    UserAction -->|Delete| DeleteUser["Delete User<br/>Account"]
    ListUsers --> UserMgmt
    SearchUser --> UserMgmt
    BanUser --> UpdateUserDB["Update User<br/>Status in DB"]
    UpdateUserDB --> UserMgmt
    DeleteUser --> RemoveUser["Remove User<br/>from MongoDB"]
    RemoveUser --> UserMgmt
    
    View -->|Orders| OrderMgmt["Order Management<br/>Page"]
    OrderMgmt --> OrderAction{"Action?"}
    OrderAction -->|View All| ListOrders["List All Orders<br/>Status, User, Date"]
    OrderAction -->|Update Status| UpdateStatus["Change Order<br/>Status<br/>pending/completed/refunded"]
    ListOrders --> OrderMgmt
    UpdateStatus --> SaveOrder["Update Order<br/>in MongoDB"]
    SaveOrder --> OrderMgmt
    
    View -->|Payments| PaymentMgmt["Payment Management<br/>Page"]
    PaymentMgmt --> PaymentAction{"Action?"}
    PaymentAction -->|View| ListPayments["List Payments<br/>Status, Amount,<br/>User"]
    PaymentAction -->|Approve| ApprovePayment["Approve Pending<br/>Payment"]
    PaymentAction -->|Reject| RejectPayment["Reject Payment"]
    ListPayments --> PaymentMgmt
    ApprovePayment --> UpdatePayment["Update Payment<br/>Status to Success"]
    UpdatePayment --> PaymentMgmt
    RejectPayment --> UpdatePayment2["Update Status<br/>to Failed"]
    UpdatePayment2 --> PaymentMgmt
    
    View -->|Categories| CatMgmt["Category Management<br/>Page"]
    CatMgmt --> CatAction{"Action?"}
    CatAction -->|View| ListCats["List Categories"]
    CatAction -->|Add| AddCat["Add New Category"]
    CatAction -->|Edit| EditCat["Edit Category"]
    CatAction -->|Delete| DelCat["Delete Category"]
    ListCats --> CatMgmt
    AddCat --> SaveCat["Save to MongoDB"]
    SaveCat --> CatMgmt
    EditCat --> UpdateCat["Update in MongoDB"]
    UpdateCat --> CatMgmt
    DelCat --> RemoveCat["Remove from DB"]
    RemoveCat --> CatMgmt
    
    View -->|Reviews| ReviewMgmt["Review Management<br/>Page"]
    ReviewMgmt --> ReviewAction{"Action?"}
    ReviewAction -->|View| ListReviews["List Reviews<br/>Status, Rating,<br/>User"]
    ReviewAction -->|Publish| PubReview["Publish Review"]
    ReviewAction -->|Delete| DelReview["Delete Review"]
    ListReviews --> ReviewMgmt
    PubReview --> UpdateReview["Update Status<br/>in MongoDB"]
    UpdateReview --> ReviewMgmt
    DelReview --> RemoveReview["Remove from DB"]
    RemoveReview --> ReviewMgmt
    
    View -->|Settings| Settings["Admin Settings<br/>Configuration"]
    Settings --> Dashboard
    
    Dashboard --> Logout["Click Logout"]
    Logout --> End([Admin Session End])
    
    style Start fill:#90EE90
    style End fill:#90EE90
    style Dashboard fill:#FFB6C1
    style Stats fill:#87CEEB
```

## 5. Payment Processing Flow

```mermaid
flowchart TD
    Start([User at Checkout]) --> ReviewOrder["Review Order Items<br/>& Total Amount"]
    ReviewOrder --> ClickPay["Click 'Pay Now'<br/>or 'Complete Purchase'"]
    ClickPay --> ValidateOrder{"Order Valid?<br/>- Has Items<br/>- Valid Address"}
    
    ValidateOrder -->|No| Error1["Show Error<br/>Complete Details"]
    Error1 --> ReviewOrder
    
    ValidateOrder -->|Yes| CreatePayment["Create Payment<br/>Record in MongoDB<br/>Status: 'pending'"]
    CreatePayment --> CreateSession["Create Stripe<br/>Checkout Session"]
    CreateSession --> RedirectStripe["Redirect to<br/>Stripe Payment Page"]
    
    RedirectStripe --> StripeAuth["Stripe Authenticates<br/>Card Details"]
    StripeAuth --> StripeStatus{"Payment<br/>Authorized?"}
    
    StripeStatus -->|Declined| PayFailed["Payment Failed"]
    PayFailed --> UpdatePaymentFail["Update Payment<br/>Status: 'failed'"]
    UpdatePaymentFail --> ErrorMsg["Show Error &<br/>Retry Option"]
    ErrorMsg --> ReviewOrder
    
    StripeStatus -->|Success| PaySuccess["Payment Successful<br/>Stripe Returns Token"]
    PaySuccess --> UpdatePaymentSuccess["Update Payment<br/>Status: 'success'"]
    UpdatePaymentSuccess --> CreateOrder["Create Order<br/>Record"]
    
    CreateOrder --> UpdateUser["Update User Document<br/>- Add to purchases<br/>- Clear cart<br/>- Update history"]
    UpdateUser --> GenerateInvoice["Generate Invoice<br/>with Order Details"]
    GenerateInvoice --> SendConfirm["Send Confirmation<br/>Email to User"]
    SendConfirm --> CreateNotif["Create Notification<br/>for User"]
    CreateNotif --> Redirect["Redirect to<br/>Order Success Page"]
    Redirect --> End([Payment Complete])
    
    style Start fill:#90EE90
    style End fill:#90EE90
    style PaySuccess fill:#FFD700
    style PayFailed fill:#FF6B6B
    style StripeAuth fill:#87CEEB
```

## 6. Notification System Flow

```mermaid
flowchart TD
    Start([System Event Triggered]) --> EventType{"What Event?"}
    
    EventType -->|New Order| Event1["Order Created<br/>by User"]
    EventType -->|Payment Status| Event2["Payment Success/<br/>Failed"]
    EventType -->|New Review| Event3["Review Posted<br/>on Book"]
    EventType -->|Book Available| Event4["Book Back in<br/>Stock"]
    EventType -->|Recommendation| Event5["New Recommendation<br/>for User"]
    
    Event1 --> CreateNotif1["Create Notification<br/>Title: Order Confirmation<br/>Message: Order Details"]
    Event2 --> CreateNotif2["Create Notification<br/>Title: Payment Status<br/>Message: Success/Failed Details"]
    Event3 --> CreateNotif3["Create Notification<br/>Title: New Review<br/>Message: Review Details"]
    Event4 --> CreateNotif4["Create Notification<br/>Title: Stock Available<br/>Message: Book is Available"]
    Event5 --> CreateNotif5["Create Notification<br/>Title: Recommendation<br/>Message: We recommend this book"]
    
    CreateNotif1 --> SaveDB1["Save to User.notifications<br/>in MongoDB"]
    CreateNotif2 --> SaveDB2["Save to User.notifications<br/>in MongoDB"]
    CreateNotif3 --> SaveDB3["Save to User.notifications<br/>in MongoDB"]
    CreateNotif4 --> SaveDB4["Save to User.notifications<br/>in MongoDB"]
    CreateNotif5 --> SaveDB5["Save to User.notifications<br/>in MongoDB"]
    
    SaveDB1 --> SendEmail1["Send Email<br/>Notification"]
    SaveDB2 --> SendEmail2["Send Email<br/>Notification"]
    SaveDB3 --> SendEmail3["Send Email<br/>Notification"]
    SaveDB4 --> SendEmail4["Send Email<br/>Notification"]
    SaveDB5 --> SendEmail5["Send Email<br/>Notification"]
    
    SendEmail1 --> DisplayInApp["Display in User<br/>Dashboard/Bell Icon"]
    SendEmail2 --> DisplayInApp
    SendEmail3 --> DisplayInApp
    SendEmail4 --> DisplayInApp
    SendEmail5 --> DisplayInApp
    
    DisplayInApp --> UserView{"User Views<br/>Notification?"}
    UserView -->|Yes| MarkRead["Mark as Read<br/>in MongoDB"]
    UserView -->|No| Archived["Auto-archived<br/>after 30 days"]
    
    MarkRead --> End([Notification Processed])
    Archived --> End
    
    style Start fill:#90EE90
    style End fill:#90EE90
    style DisplayInApp fill:#87CEEB
```

---

**Last Updated**: June 2026  
**System**: Bookflix & Chill Platform  
**All flows follow secure practices with input validation, error handling, and database transactions**
