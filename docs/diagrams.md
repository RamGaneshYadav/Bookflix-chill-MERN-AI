# Diagrams

## System Architecture

```mermaid
flowchart LR
  A[React Frontend] -->|API calls| B[Express API]
  B --> C[MongoDB Atlas]
  B --> D[Stripe Payment]
  B --> E[Cloudinary Storage]
  A --> F[User Browser]
```

## ER Diagram

```mermaid
erDiagram
  USER ||--o{ REVIEW : writes
  USER ||--o{ BOOKMARK : bookmarks
  USER ||--o{ SUBSCRIPTION : subscribes
  BOOK ||--o{ REVIEW : receives
  BOOK }o--|| CATEGORY : categorizes
  USER ||--o{ NOTIFICATION : receives
```
