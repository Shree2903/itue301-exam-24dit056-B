
# SwiftParcel - Courier Booking and Tracking System

## Project Overview

SwiftParcel is a courier booking and tracking web application developed using React, Node.js, Express.js and MongoDB.

## Task 1: Frontend Development

### Features
- Customer and agent login interface
- Role-based navigation
- Protected routes
- Parcel booking form
- Estimated delivery charge calculation
- My Parcels page
- Parcel cards with tracking details
- Parcel status badges
- Express service tag
- Cancel button for booked parcels
- Lazy-loaded Agent Panel

### Technologies
- React
- Vite
- JavaScript
- React Router
- CSS

## Task 2: API Consumption, Lazy Loading and Performance

### Features
- Fetch customer parcels using GET API
- Cancel parcels using PATCH API
- Book parcels using POST API
- JWT token authorization
- Loading and error handling
- Automatic logout on unauthorized response
- Status-based parcel filtering
- Lazy loading using React.lazy()
- Suspense fallback

### Performance Comparison

| Configuration | Main JavaScript Bundle | AgentPanel Chunk | Build Time |
|---|---:|---:|---:|
| Before Lazy Loading | 265.97 kB | Not generated | 211 ms |
| After Lazy Loading | 267.70 kB | 0.25 kB | 226 ms |

### Observation

Before lazy loading, the Agent Panel was included in the main JavaScript bundle.

After lazy loading, the Agent Panel was separated into its own JavaScript chunk and can be downloaded when the Agent Panel route is opened.

## Task 3: Backend Development

Backend implementation and API details will be added here.
