# Zest - Event Management System API Documentation

## Overview
Zest is an event management system that allows users to browse, book events, organizers to create and manage events, and administrators to manage the platform.

## Base URLs
- Production: `https://zest-activation-backend-production.up.railway.app`

## Authentication
Most endpoints require authentication using JWT tokens. The token should be included in the Authorization header as `Bearer {token}`.

---

## Authentication Endpoints

### Register User
- **Endpoint**: `POST /auth/register`
- **Description**: Register a new user account
- **Headers**: 
  - `Content-Type: application/json`
- **Request Body**:
```json
{
  "name": "string",
  "email": "string",
  "password": "string",
  "role": "USER | ORGANIZER | ADMIN"
}
```
- **Success Response**:
```json
{
  "message": "Registration successful",
  "userId": "string",
  "role": "string",
  "token": "string"
}
```
- **Error Responses**:
  - `400 Bad Request`: Invalid input data
  - `409 Conflict`: Email already exists

---

### Login User
- **Endpoint**: `POST /auth/login`
- **Description**: Authenticate user and receive JWT token
- **Headers**: 
  - `Content-Type: application/json`
- **Request Body**:
```json
{
  "email": "string",
  "password": "string"
}
```
- **Success Response**:
```json
{
  "message": "Login successful",
  "userId": "string",
  "role": "string",
  "token": "string"
}
```
- **Error Responses**:
  - `401 Unauthorized`: Invalid credentials
  - `400 Bad Request`: Missing fields

---

## Event Endpoints

### Create Event (Organizer Only)
- **Endpoint**: `POST /api/events/{organizerId}`
- **Description**: Create a new event
- **Headers**: 
  - `Authorization: Bearer {token}`
  - `Content-Type: application/json`
- **Path Parameters**:
  - `organizerId`: ID of the organizer creating the event
- **Request Body**:
```json
{
  "title": "string",
  "description": "string",
  "category": "string",
  "location": "string",
  "eventDate": "2023-12-31T10:00:00",
  "totalSeats": 100,
  "availableSeats": 100,
  "price": 25.99
}
```
- **Success Response**:
```json
{
  "id": "string",
  "eventId": "string",
  "organizerId": "string",
  "title": "string",
  "description": "string",
  "category": "string",
  "location": "string",
  "eventDate": "2023-12-31T10:00:00",
  "totalSeats": 100,
  "availableSeats": 100,
  "price": 25.99,
  "status": "PENDING",
  "isDeleted": false,
  "imageUrl": "string",
  "imageS3Key": "string",
  "createdAt": "2023-12-01T10:00:00"
}
```

### Upload Event Image
- **Endpoint**: `POST /api/events/{eventId}/image`
- **Description**: Upload an image for an event
- **Headers**: 
  - `Authorization: Bearer {token}`
- **Content-Type**: `multipart/form-data`
- **Form Data**:
  - `file`: Image file to upload
- **Path Parameters**:
  - `eventId`: ID of the event
- **Success Response**:
```json
{
  "message": "Image uploaded successfully"
}
```
- **Error Responses**:
  - `400 Bad Request`: Invalid multipart request
  - `503 Service Unavailable`: Image upload service unavailable

### Get All Events
- **Endpoint**: `GET /api/events`
- **Description**: Get all active events
- **Success Response**:
```json
[
  {
    "id": "string",
    "eventId": "string",
    "organizerId": "string",
    "title": "string",
    "description": "string",
    "category": "string",
    "location": "string",
    "eventDate": "2023-12-31T10:00:00",
    "totalSeats": 100,
    "availableSeats": 100,
    "price": 25.99,
    "status": "ACTIVE",
    "isDeleted": false,
    "imageUrl": "string",
    "imageS3Key": "string",
    "createdAt": "2023-12-01T10:00:00"
  }
]
```

### Get Organizer's Events
- **Endpoint**: `GET /api/events/organizer/{organizerId}`
- **Description**: Get all events created by a specific organizer
- **Headers**: 
  - `Authorization: Bearer {token}`
- **Path Parameters**:
  - `organizerId`: ID of the organizer
- **Success Response**:
```json
[
  {
    "id": "string",
    "eventId": "string",
    "organizerId": "string",
    "title": "string",
    "description": "string",
    "category": "string",
    "location": "string",
    "eventDate": "2023-12-31T10:00:00",
    "totalSeats": 100,
    "availableSeats": 100,
    "price": 25.99,
    "status": "ACTIVE",
    "isDeleted": false,
    "imageUrl": "string",
    "imageS3Key": "string",
    "createdAt": "2023-12-01T10:00:00"
  }
]
```

### Delete Event
- **Endpoint**: `DELETE /api/events/{eventId}`
- **Description**: Delete an event (soft delete - sets isDeleted to true)
- **Headers**: 
  - `Authorization: Bearer {token}`
- **Path Parameters**:
  - `eventId`: ID of the event to delete
- **Success Response**: `204 No Content`

---

## Booking Endpoints

### Book an Event
- **Endpoint**: `POST /api/bookings/{userId}/{eventId}`
- **Description**: Book tickets for an event
- **Headers**: 
  - `Authorization: Bearer {token}`
- **Path Parameters**:
  - `userId`: ID of the user making the booking
  - `eventId`: ID of the event to book
- **Query Parameters**:
  - `quantity`: Number of tickets to book
- **Success Response**:
```json
{
  "id": "string",
  "eventId": "string",
  "userId": "string",
  "quantity": 2,
  "bookingTime": "2023-12-01T10:00:00",
  "status": "CONFIRMED"
}
```
- **Error Responses**:
  - `400 Bad Request`: Not enough available seats
  - `404 Not Found`: Event or user not found

### Get User's Bookings
- **Endpoint**: `GET /api/bookings/user/{userId}`
- **Description**: Get all bookings made by a specific user
- **Headers**: 
  - `Authorization: Bearer {token}`
- **Path Parameters**:
  - `userId`: ID of the user
- **Success Response**:
```json
[
  {
    "id": "string",
    "eventId": "string",
    "userId": "string",
    "quantity": 2,
    "bookingTime": "2023-12-01T10:00:00",
    "status": "CONFIRMED"
  }
]
```

### Cancel Booking
- **Endpoint**: `PUT /api/bookings/cancel/{bookingId}/{userId}`
- **Description**: Cancel a booking
- **Headers**: 
  - `Authorization: Bearer {token}`
- **Path Parameters**:
  - `bookingId`: ID of the booking to cancel
  - `userId`: ID of the user cancelling the booking
- **Success Response**:
```json
{
  "id": "string",
  "eventId": "string",
  "userId": "string",
  "quantity": 2,
  "bookingTime": "2023-12-01T10:00:00",
  "status": "CANCELLED"
}
```

### Get All Bookings (Admin Only)
- **Endpoint**: `GET /api/bookings/all`
- **Description**: Get all bookings in the system (admin access required)
- **Headers**: 
  - `Authorization: Bearer {token}`
- **Success Response**:
```json
[
  {
    "id": "string",
    "eventId": "string",
    "userId": "string",
    "quantity": 2,
    "bookingTime": "2023-12-01T10:00:00",
    "status": "CONFIRMED"
  }
]
```

---

## Admin Endpoints

> Note: All admin endpoints require the user to have ADMIN role.

### Get All Users
- **Endpoint**: `GET /api/admin/users`
- **Description**: Get all users with role USER
- **Headers**: 
  - `Authorization: Bearer {token}`
- **Success Response**:
```json
[
  {
    "userId": "string",
    "name": "string",
    "email": "string",
    "role": "USER",
    "isActive": true,
    "approved": true,
    "createdAt": "2023-12-01T10:00:00"
  }
]
```

### Get All Organizers
- **Endpoint**: `GET /api/admin/organizers`
- **Description**: Get all users with role ORGANIZER
- **Headers**: 
  - `Authorization: Bearer {token}`
- **Success Response**:
```json
[
  {
    "userId": "string",
    "name": "string",
    "email": "string",
    "role": "ORGANIZER",
    "isActive": true,
    "approved": true,
    "createdAt": "2023-12-01T10:00:00"
  }
]
```

### Get All Events
- **Endpoint**: `GET /api/admin/events`
- **Description**: Get all active events
- **Headers**: 
  - `Authorization: Bearer {token}`
- **Success Response**:
```json
[
  {
    "id": "string",
    "eventId": "string",
    "organizerId": "string",
    "title": "string",
    "description": "string",
    "category": "string",
    "location": "string",
    "eventDate": "2023-12-31T10:00:00",
    "totalSeats": 100,
    "availableSeats": 100,
    "price": 25.99,
    "status": "ACTIVE",
    "isDeleted": false,
    "imageUrl": "string",
    "imageS3Key": "string",
    "createdAt": "2023-12-01T10:00:00"
  }
]
```

### Get All Bookings
- **Endpoint**: `GET /api/admin/bookings`
- **Description**: Get all bookings in the system
- **Headers**: 
  - `Authorization: Bearer {token}`
- **Success Response**:
```json
[
  {
    "id": "string",
    "eventId": "string",
    "userId": "string",
    "quantity": 2,
    "bookingTime": "2023-12-01T10:00:00",
    "status": "CONFIRMED"
  }
]
```

### Get Dashboard Counts
- **Endpoint**: `GET /api/admin/dashboard`
- **Description**: Get dashboard statistics
- **Headers**: 
  - `Authorization: Bearer {token}`
- **Success Response**:
```json
{
  "totalUsers": 10,
  "totalOrganizers": 5,
  "totalEvents": 20,
  "totalBookings": 50
}
```

### Toggle Block User
- **Endpoint**: `PUT /api/admin/users/{id}/block`
- **Description**: Toggle user's active status (block/unblock)
- **Headers**: 
  - `Authorization: Bearer {token}`
- **Path Parameters**:
  - `id`: ID of the user to block/unblock
- **Success Response**:
```json
{
  "message": "User block status updated"
}
```

### Approve Event
- **Endpoint**: `PUT /api/admin/events/{eventId}/approve`
- **Description**: Approve a pending event
- **Headers**: 
  - `Authorization: Bearer {token}`
- **Path Parameters**:
  - `eventId`: ID of the event to approve
- **Success Response**:
```json
{
  "message": "Event approved successfully"
}
```

### Reject Event
- **Endpoint**: `PUT /api/admin/events/{eventId}/reject`
- **Description**: Reject an event
- **Headers**: 
  - `Authorization: Bearer {token}`
- **Path Parameters**:
  - `eventId`: ID of the event to reject
- **Success Response**:
```json
{
  "message": "Event rejected successfully"
}
```

### Delete Event
- **Endpoint**: `DELETE /api/admin/events/{id}`
- **Description**: Permanently delete an event
- **Headers**: 
  - `Authorization: Bearer {token}`
- **Path Parameters**:
  - `id`: ID of the event to delete
- **Success Response**:
```json
{
  "message": "Event deleted successfully"
}
```

### Change Event Status
- **Endpoint**: `PUT /api/admin/events/{id}/status`
- **Description**: Change event status to ACTIVE or CANCELLED
- **Headers**: 
  - `Authorization: Bearer {token}`
- **Path Parameters**:
  - `id`: ID of the event
- **Query Parameters**:
  - `status`: New status (must be "ACTIVE" or "CANCELLED")
- **Success Response**:
```json
{
  "message": "Event status updated"
}
```

---

## Data Models

### User
```json
{
  "userId": "string",
  "name": "string",
  "email": "string",
  "password": "string",
  "role": "USER | ORGANIZER | ADMIN",
  "isActive": true,
  "approved": true,
  "createdAt": "2023-12-01T10:00:00"
}
```

### Event
```json
{
  "id": "string",
  "eventId": "string",
  "organizerId": "string",
  "title": "string",
  "description": "string",
  "category": "string",
  "location": "string",
  "eventDate": "2023-12-31T10:00:00",
  "totalSeats": 100,
  "availableSeats": 100,
  "price": 25.99,
  "status": "PENDING | ACTIVE | CANCELLED | REJECTED",
  "isDeleted": false,
  "imageUrl": "string",
  "imageS3Key": "string",
  "createdAt": "2023-12-01T10:00:00"
}
```

### Booking
```json
{
  "id": "string",
  "eventId": "string",
  "userId": "string",
  "quantity": 2,
  "bookingTime": "2023-12-01T10:00:00",
  "status": "CONFIRMED | CANCELLED"
}
```

### Image
```json
{
  "id": "string",
  "entityId": "string",
  "entityType": "string",
  "imageUrl": "string",
  "imageS3Key": "string",
  "fileName": "string",
  "contentType": "string",
  "fileSize": 12345,
  "createdAt": "2023-12-01T10:00:00",
  "updatedAt": "2023-12-01T10:00:00"
}
```

### Role
Enum values: `ADMIN`, `ORGANIZER`, `USER`

### BookingStatus
Enum values: `CONFIRMED`, `CANCELLED`

---

## Error Handling

Common error responses:

- `400 Bad Request`: Malformed request or validation error
- `401 Unauthorized`: Missing or invalid authentication token
- `403 Forbidden`: Insufficient permissions for the requested action
- `404 Not Found`: Requested resource does not exist
- `409 Conflict`: Resource conflict (e.g., duplicate email)
- `500 Internal Server Error`: Unexpected server error
- `503 Service Unavailable`: External service unavailable (e.g., S3 storage)