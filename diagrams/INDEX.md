# 📊 Diagrams Index - Bookflix & Chill

Complete collection of all system diagrams for the Bookflix & Chill MERN application.

## 📂 Available Diagrams

### 1. 🏗️ System Architecture
**File**: [SYSTEM_ARCHITECTURE.md](SYSTEM_ARCHITECTURE.md)

Contains:
- High-level system architecture (Frontend → Backend → Database → External Services)
- Detailed system components breakdown
- Data flow architecture
- Authentication & authorization flow

**Use Case**: Understand overall system design and component interactions

---

### 2. 🔗 Entity-Relationship (ER) Diagram
**File**: [ER_DIAGRAM.md](ER_DIAGRAM.md)

Contains:
- Database schema relationships
- All MongoDB collections and their attributes
- Cardinality information (1:N, N:M relationships)
- Collection-specific details (indexes, constraints, unique fields)

**Use Case**: Database design, data model understanding, relationship mapping

---

### 3. 🎭 Use Case Diagram
**File**: [USE_CASE_DIAGRAM.md](USE_CASE_DIAGRAM.md)

Contains:
- System actors (User, Admin, System)
- 9 major use case categories (40+ specific use cases)
- Authentication use cases
- Browse & search use cases
- User interaction use cases
- Shopping & payment use cases
- Subscription use cases
- Account management use cases
- Admin management use cases
- System task use cases

**Use Case**: Feature planning, requirement gathering, user story mapping

---

### 4. 🔄 Flowchart Diagrams
**File**: [FLOWCHART_DIAGRAMS.md](FLOWCHART_DIAGRAMS.md)

Contains 6 detailed process flows:

1. **User Registration & Authentication Flow**
   - Account creation with role selection
   - Email verification
   - Admin code validation
   - Password hashing & security

2. **User Login Flow**
   - Credential validation
   - JWT token generation
   - Role-based redirection
   - Session management

3. **Book Browsing & Purchasing Flow**
   - Search & filter functionality
   - Book detail viewing
   - Review management
   - Cart operations
   - Checkout process
   - Stripe payment integration

4. **Admin Dashboard Flow**
   - Dashboard overview
   - Book management (CRUD)
   - User management
   - Order management
   - Payment management
   - Category management
   - Review moderation

5. **Payment Processing Flow**
   - Order validation
   - Stripe session creation
   - Payment authorization
   - Order creation
   - Email notifications
   - Invoice generation

6. **Notification System Flow**
   - Event-triggered notifications
   - Email dispatch
   - In-app notification storage
   - Read/unread status tracking

**Use Case**: Process understanding, developer documentation, quality assurance testing

---

## 📖 Quick Reference

| Diagram | Purpose | Audience | Detail Level |
|---------|---------|----------|--------------|
| System Architecture | Understand system components & data flow | Team, Stakeholders | High-level |
| ER Diagram | Database schema & relationships | Backend, Database | Technical |
| Use Case Diagram | Feature & requirement mapping | Product, QA | Functional |
| Flowcharts | Process flows & logic | Developers, QA | Detailed |

---

## 🚀 How to Use These Diagrams

### For Developers
1. Start with **System Architecture** to understand the tech stack
2. Review **ER Diagram** to understand the database structure
3. Check **Flowcharts** for implementation details
4. Reference **Use Cases** for feature specifications

### For QA/Testing
1. Use **Use Cases** to identify test scenarios
2. Reference **Flowcharts** for test paths
3. Use **System Architecture** for integration testing

### For Stakeholders/Product Managers
1. Review **Use Case Diagram** for feature overview
2. Check **System Architecture** for technology understanding
3. Reference **Flowcharts** for user journey understanding

---

## 📝 Diagram Formats

All diagrams are created using **Mermaid.js** syntax:
- Visual, interactive rendering
- Easy to update & version control
- Can be converted to PNG/SVG
- Compatible with GitHub, GitLab, Confluence

---

## 🔄 Updating Diagrams

When making changes to the system:
1. Update relevant diagram(s)
2. Keep this index updated
3. Sync with documentation
4. Update version date in each diagram

---

## 📊 Summary Statistics

- **Total Diagrams**: 4 types
- **Total Use Cases**: 40+
- **Flowchart Processes**: 6
- **Database Collections**: 9
- **API Endpoints**: 30+
- **Relationships**: 15+ entity relationships

---

**Last Updated**: June 2026  
**System**: Bookflix & Chill MERN Application  
**Status**: Complete ✅
