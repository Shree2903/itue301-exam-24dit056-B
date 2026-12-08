# SwiftParcel – Courier Booking & Tracking System

## Project Overview

SwiftParcel is a courier booking and tracking web application developed using React, Node.js, Express.js, and MongoDB.

The system allows customers to register, log in, book parcels, view their parcel details, and cancel eligible bookings. Agents can manage hub operations and update parcel delivery statuses.

The project demonstrates frontend development, REST API integration, backend development, database validation, caching, event-driven processing, and scalability concepts.

---

## Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| API Testing | Thunder Client |
| Caching | node-cache |
| Event Processing | Node.js EventEmitter |
| Version Control | Git, GitHub |
| Performance | React.lazy(), Suspense |

---

# Task 1: Frontend Development

## Features

- Customer and agent login interfaces.
- Role-based navigation.
- Protected routes.
- Parcel booking form.
- Estimated delivery charge calculation.
- My Parcels page.
- Parcel cards displaying tracking information.
- Parcel status badges.
- Express service identification.
- Cancel button for eligible booked parcels.
- Lazy-loaded Agent Panel.

## Frontend Structure

The frontend is developed using React and Vite.

Reusable components and pages are organized to make the application easier to maintain and extend.

## Styling

The application uses a responsive design with a light lavender background, dark purple navigation bar, purple buttons, and white parcel and form cards.

---

# Task 2: API Consumption, Lazy Loading and Performance

## API Integration

The frontend uses JavaScript `fetch()` to communicate with the backend REST APIs.

### Features

- Fetch customer parcels using GET API.
- Book parcels using POST API.
- Cancel parcels using PATCH API.
- JWT token authorization.
- Loading and error handling.
- Automatic logout on unauthorized responses.
- Status-based parcel filtering.
- API response handling.

## Lazy Loading

React's `React.lazy()` and `Suspense` are used to load the Agent Panel only when required.

This reduces the initial loading work by separating the Agent Panel into its own JavaScript chunk.

## Performance Comparison

| Configuration | Main JavaScript Bundle | Agent Panel Chunk | Build Time |
|---|---:|---:|---:|
| Before Lazy Loading | 265.97 kB | Not generated | 211 ms |
| After Lazy Loading | 267.70 kB | 0.25 kB | 226 ms |

### Observation

Before lazy loading, the Agent Panel was included in the main JavaScript bundle. After lazy loading, it was separated into its own chunk and can be loaded when the Agent Panel route is accessed.

---

# Task 3: Backend Development and REST API Design

## Backend Implementation

The backend is developed using Node.js and Express.js.

The application follows a modular structure with separate folders for routes, controllers, models, middleware, and database configuration.

## REST API Endpoints

### Authentication APIs

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/v1/auth/register` | Public |
| POST | `/api/v1/auth/login` | Public |

### Hub APIs

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/v1/hubs` | Public |
| PATCH | `/api/v1/hubs/:id` | Agent |

### Parcel APIs

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/v1/parcels` | Customer |
| GET | `/api/v1/parcels/my` | Customer |
| PATCH | `/api/v1/parcels/:id/cancel` | Customer – Owner only |
| PATCH | `/api/v1/parcels/:id/status` | Agent/Admin |

## Authentication and Authorization

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Authentication middleware verifies tokens.
- Authorization middleware checks user roles.
- Customers can access their own parcel information.
- Agents can manage hub operations and parcel delivery statuses.

## Richardson Maturity Model

**Level 2 – HTTP Verbs and Resources**

The API uses resource-based URLs and HTTP methods such as GET, POST, and PATCH to perform operations. It also uses appropriate HTTP response status codes. Hypermedia controls are not implemented, so the API does not reach Level 3.

---

# Task 4: MongoDB, Mongoose Validation and Business Rules

## Database

MongoDB is used as the database, and Mongoose is used for schema definition, validation, and database operations.

Database name: `swiftparcel`

### Customer Collection

| Field | Validation / Description |
|---|---|
| name | Required |
| email | Required, unique, lowercase |
| password | Required, excluded from query results by default |
| phone | String |
| role | customer, agent, admin; default customer |

### Hub Collection

| Field | Validation / Description |
|---|---|
| name | Required |
| city | Required |
| pincode | Required, exactly 6 digits |
| isOperational | Boolean, default true |

### Parcel Collection

| Field | Validation / Description |
|---|---|
| trackingId | Required and unique |
| customerId | Required reference to Customer |
| originHubId | Required reference to Hub |
| destinationCity | Required |
| weightKg | Minimum 0.1 kg, maximum 30 kg |
| serviceType | standard or express; default standard |
| charge | Required, minimum 0 |
| status | Default booked |

All three schemas use Mongoose timestamps to maintain `createdAt` and `updatedAt`.

## Database Indexing

A compound index is created on the Parcel collection:

`{ customerId: 1, createdAt: -1 }`

This improves queries that retrieve a customer's parcels in newest-first order.

## Business Rules

1. A parcel can only be booked from an existing operational hub.
2. Parcel weight must be between 0.1 kg and 30 kg.
3. Delivery charges are calculated on the server.
4. Client-provided charges are ignored.
5. Every parcel receives a unique tracking ID.
6. Customers can cancel only their own parcels while the status is `booked`.
7. Parcel status must follow the defined forward sequence:

   `booked → in-transit → out-for-delivery → delivered`

8. Customers can retrieve only their own parcels.
9. The origin hub information is populated when retrieving customer parcels.

## Error Handling

The backend handles common Mongoose and MongoDB errors:

| Error | HTTP Status |
|---|---:|
| Mongoose ValidationError | 400 Bad Request |
| Duplicate key error (11000) | 409 Conflict |
| Mongoose CastError | 400 Bad Request |

Validation errors return a list of validation messages to help identify invalid data.

---

# Task 5: Caching, Event-Driven Processing and Scaling Analysis

## A. In-Memory Caching

The `node-cache` package is used to cache the response of:

`GET /api/v1/hubs`

### Implementation Details

- Cache key: `hubs:all`
- Time to live (TTL): 60 seconds
- `X-Cache: MISS` indicates that data was fetched from MongoDB.
- `X-Cache: HIT` indicates that data was served from the cache.
- The cached key is deleted when an agent updates a hub.
- The next GET request after an update fetches fresh data from MongoDB.

### Cache Behaviour

| Request | Expected X-Cache Header |
|---|---|
| First GET request | MISS |
| Subsequent GET request | HIT |
| GET after hub update | MISS |

## B. Response-Time Evidence

Response times are measured using Thunder Client.

| Request | Cache Status | Response Time |
|---|---|---:|
| 1 | MISS | To be recorded |
| 2 | MISS | To be recorded |
| 3 | MISS | To be recorded |
| 4 | HIT | To be recorded |
| 5 | HIT | To be recorded |
| 6 | HIT | To be recorded |
| **Average MISS** | | **To be calculated** |
| **Average HIT** | | **To be calculated** |

**Interpretation:** Cache HIT requests are expected to respond faster because the cached response is returned without querying MongoDB. Actual performance depends on server load and database response time.

## C. Event-Driven Background Processing

A custom event system is implemented using Node.js `EventEmitter`.

### Implementation

- Created a custom `ParcelEvents` class extending `EventEmitter`.
- Exported one shared event instance from `events/parcelEvents.js`.
- Registered the notification listener once when the server starts.
- After a parcel is saved, the backend emits the `parcel-booked` event.
- Event data includes:
  - Tracking ID
  - Destination city
  - Customer email

### Notification Listener

The listener is implemented separately in:

`listeners/notificationListener.js`

It simulates an SMS notification using a 2-second delay.

The listener logs:

- `[NOTIFY] start` – Notification processing begins.
- `[NOTIFY] done` – Notification processing finishes.
- `[NOTIFY] error` – Errors are caught and logged.

### Asynchronous API Response

The parcel booking API sends its `201 Created` response without waiting for the notification to finish.

The backend terminal provides evidence that the POST request log appears before the `[NOTIFY] done` log.

This demonstrates non-blocking event-driven background processing.

## D. Scaling Analysis

When SwiftParcel runs three backend instances behind a load balancer, each instance has its own separate `node-cache`. This can cause inconsistent cached data between instances.

Redis would replace `node-cache` because it provides a shared distributed cache accessible to all instances.

An in-process EventEmitter works only within its own backend instance. RabbitMQ or Kafka would replace it to provide shared message delivery across instances.

Using shared infrastructure for caching and background messaging helps keep backend instances stateless and easier to scale.

---

# Project Setup and Execution

## Prerequisites

- Node.js
- MongoDB
- MongoDB Compass
- VS Code
- Thunder Client extension

## Backend Setup

Open a terminal and navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1h
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

## Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create or configure the frontend `.env` file:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

---

# GitHub Repository

The project is maintained using Git and GitHub.

Repository: `https://github.com/Shree2903/itue301-exam-24dit056-B`

Changes are committed and pushed to the main branch during development.

---

# Conclusion

SwiftParcel demonstrates the development of a full-stack courier booking and tracking application. The project covers React frontend development, REST API integration, JWT authentication, MongoDB database design, Mongoose validation, business rules, in-memory caching, event-driven asynchronous processing, and backend scaling concepts.

It provides practical experience in building modular, secure, and scalable web applications.
