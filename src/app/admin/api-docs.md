# Admin API Documentation

This document outlines the API endpoints available for the Admin/CMS system.

## Authentication

All admin API endpoints require authentication with admin role JWT token.

```
Authorization: Bearer <admin-jwt-token>
```

## Properties Management

### Get All Properties
```
GET /api/admin/properties
```

### Get Property by ID
```
GET /api/admin/properties/:id
```

### Create Property
```
POST /api/admin/properties
Content-Type: application/json

{
  "name": "Property Name",
  "slug": "property-slug",
  "location": "Location",
  "image": "image-url",
  "projectType": "Residential",
  "minInvestment": 500000,
  "availableInvestment": 25000000,
  "projectValue": 150000000,
  "duration": "36 months",
  "investmentModels": ["direct-cash", "emi"],
  "status": "open",
  "description": "Property description"
}
```

### Update Property
```
PUT /api/admin/properties/:id
Content-Type: application/json

{
  // Same as create
}
```

### Delete Property
```
DELETE /api/admin/properties/:id
```

## Investment Plans Management

### Get All Plans
```
GET /api/admin/investment-plans
```

### Get Plan by ID
```
GET /api/admin/investment-plans/:id
```

### Create Plan
```
POST /api/admin/investment-plans
Content-Type: application/json

{
  "name": "Plan Name",
  "slug": "plan-slug",
  "description": "Description",
  "keyBenefit": "Key benefit",
  "details": "Detailed information",
  "paymentMethod": "Monthly",
  "duration": "12-36 months",
  "returnTerms": "20% p.a.",
  "minInvestment": 100000,
  "calculationMethod": "simple-interest"
}
```

### Update Plan
```
PUT /api/admin/investment-plans/:id
```

### Delete Plan
```
DELETE /api/admin/investment-plans/:id
```

## Users Management

### Get All Users
```
GET /api/admin/users
```

### Get User by ID
```
GET /api/admin/users/:id
```

### Update User KYC Status
```
PUT /api/admin/users/:id/kyc
Content-Type: application/json

{
  "kycStatus": "approved",
  "notes": "KYC documents verified"
}
```

## Investment Applications

### Get All Applications
```
GET /api/admin/applications
```

### Get Application by ID
```
GET /api/admin/applications/:id
```

### Review Application
```
PUT /api/admin/applications/:id/review
Content-Type: application/json

{
  "status": "approved",
  "notes": "Application approved",
  "reviewedBy": "admin-id"
}
```

## Calculation Rules

### Get All Rules
```
GET /api/admin/calculation-rules
```

### Update Rule
```
PUT /api/admin/calculation-rules/:id
Content-Type: application/json

{
  "ruleName": "annual-return-rate",
  "ruleConfig": {
    "defaultRate": 20,
    "minRate": 15,
    "maxRate": 25
  },
  "isActive": true
}
```

## Content Management

### Update Legal Document
```
PUT /api/admin/legal/:type
Content-Type: application/json

{
  "title": "Terms of Service",
  "content": "Document content",
  "version": "1.0",
  "effectiveDate": "2024-01-01"
}
```

### Update FAQ
```
POST /api/admin/faqs
Content-Type: application/json

{
  "question": "FAQ question",
  "answer": "FAQ answer",
  "category": "General",
  "orderIndex": 1
}
```

## Analytics

### Get Dashboard Stats
```
GET /api/admin/analytics/dashboard
```

### Get Investment Trends
```
GET /api/admin/analytics/investments?period=30d
```

### Get User Growth
```
GET /api/admin/analytics/users?period=90d
```

## File Upload

### Upload Property Image
```
POST /api/admin/upload/property-image
Content-Type: multipart/form-data

file: <image-file>
```

### Upload Document
```
POST /api/admin/upload/document
Content-Type: multipart/form-data

file: <document-file>
type: "kyc" | "investment" | "property"
```

## Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message"
}
```

## Pagination

List endpoints support pagination:
```
GET /api/admin/properties?page=1&limit=10&sort=createdAt&order=desc
```

## Search & Filter

List endpoints support search and filter:
```
GET /api/admin/properties?status=open&search=mumbai
```
