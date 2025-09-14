u# Product Requirements Document (PRD)

## Project: Exquisite Edibles E-Commerce Application

### 1. About Exquisite Edibles
Exquisite Edibles is a health-focused food brand committed to providing wholesome, homemade, and thoughtfully prepared foods that support balanced living. Founded by **Faith Essien (CEO)**, the brand was born out of a passion for transparency in nutrition and the need for truly healthy snacks and meals in today’s fast-paced world.

At Exquisite Edibles, we specialize in **granola, Greek yogurt, yogurt drinks, parfaits, fresh juices, banana bread, salads, and healthy sweeteners**—all crafted with natural ingredients and no hidden additives. Our mission is simple: to make healthy eating enjoyable, accessible, and sustainable for everyone.

Whether you’re starting your day with a nourishing breakfast, grabbing a quick wholesome snack, or gifting a loved one with our healthy treat boxes, Exquisite Edibles is here to be your trusted companion on your wellness journey.

---

### 2. Overview
Exquisite Edibles will be a modern, highly animated e-commerce platform for gourmet and health-focused food products. The platform will provide an engaging shopping experience for customers, with a scalable back end for order management. The system must be built with a component-first frontend (React + Storybook + GSAP) and a Node.js backend exposing APIs consumable by both web and future mobile clients. A Postgres database will serve as the data layer.

---

### 3. MVP Scope
The following features are required for launch:

#### Customer (MVP)
- Account creation/login (email + password).
- Product browsing (basic search, filter, and sort).
- Product details view.
- Cart management (add/update/remove items).
- Checkout (address entry, order confirmation).
- Payments via **Paystack** and **Monnify** (Naira, cards, and bank transfers).
- Order history and order tracking.
- Email notifications (order confirmation and status updates).

#### Admin (MVP)
- Admin login.
- Product management (add/edit/delete products).
- Order management (view and update order status).
- Basic inventory management.

#### Technical (MVP)
- Backend API (Node.js + PostgreSQL).
- Frontend (React.js + GSAP + Storybook for components).
- File storage on **Cloudinary**.
- Hosting on low-cost platforms (e.g., Vercel for frontend, Railway/Heroku/Render for backend, Neon for Postgres).
- Basic unit and integration tests.

---

### 4. Nice-to-Have / Future Features

#### Customer (Future)
- Wishlist and favorites.
- Advanced filtering (nutrition-based, popularity, etc.).
- Gifting options with personalized notes.
- Loyalty program and reward points.
- Push notifications (for future mobile app).
- Live chat or chatbot for support.

#### Admin (Future)
- Advanced analytics (sales trends, best-sellers, low-stock alerts).
- Bulk product import/export.
- Multi-admin roles with granular permissions.
- Audit logs for all admin actions.
- Automated marketing tools (discount codes, referral system).

#### Technical (Future)
- Real-time order tracking via WebSockets.
- Background jobs with Redis + BullMQ for async tasks.
- Enhanced CI/CD pipelines.
- Visual regression testing (Storybook + Chromatic).
- Multi-language and multi-currency support.
- Additional payment gateways (Stripe, PayPal, Flutterwave).

---

### 5. Non-Functional Requirements
- **Scalability**: Backend APIs should support future mobile integration.
- **Performance**: Page loads <2s on broadband; animations smooth at 60fps.
- **Accessibility**: WCAG 2.1 AA compliance; animations respect `prefers-reduced-motion`.
- **Security**: JWT auth, hashed passwords, HTTPS enforced.
- **Maintainability**: Modular components with Storybook.
- **Testability**: Jest + React Testing Library + Playwright.
- **Cost Efficiency**: Deployable on low-budget hosting.

---

### 6. Success Metrics
- Customers can complete checkout in <3 minutes.
- 95% of animations render at 60fps.
- Admin can update order status in <10 seconds.
- System can support 100 concurrent users on starter hosting.

---
**Next Steps:**
- Validate schema and MVP API requirements.
- Prioritize MVP backlog (product browsing, cart, checkout, order tracking).
- Scaffold frontend (React + Storybook + GSAP) and backend (Node + Postgres + REST).
