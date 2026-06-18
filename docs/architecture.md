# Architecture Overview

## System Layers

- **Frontend**: React SPA with Tailwind CSS, Redux Toolkit state management, route guards, and animated Netflix-inspired UI sections.
- **Backend**: Express service with MVC pattern, API routes, JWT authentication, role-based authorization, and secure middleware.
- **Database**: MongoDB Atlas schema design with Users, Books, Reviews, Categories, Subscriptions, and Recommendations.
- **DevOps**: Docker Compose, GitHub Actions CI, deployment-ready Dockerfiles, and environment variable-driven configuration.

## Data Flow

1. User interacts with React frontend.
2. Axios calls `/api/*` endpoints.
3. Backend authenticates requests using JWT and role-based middleware.
4. Business logic executes in controllers and services.
5. MongoDB stores persistent data.
6. Stripe handles subscription payments.
7. Cloudinary manages image uploads and asset delivery.
