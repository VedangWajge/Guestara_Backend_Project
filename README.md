# Guestara Menu Management System - Internship Assignment

A comprehensive Node.js backend system for managing restaurant menu items in a hierarchical structure: **Categories → SubCategories → Items**. Built with Express.js and MongoDB.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Setup](#project-setup)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Assignment Questions & Answers](#assignment-questions--answers)
  - [1. Database Choice & Justification](#1-which-database-you-have-chosen-and-why)
  - [2. Key Learnings](#2-three-things-learned-from-this-assignment)
  - [3. Most Difficult Part](#3-what-was-the-most-difficult-part-of-the-assignment)
  - [4. Future Improvements](#4-what-would-you-have-done-differently-given-more-time)

---

## Features

- **Hierarchical Menu Management**: Three-tier structure (Category → SubCategory → Item)
- **CRUD Operations**: Full Create, Read, Update operations for all entities
- **Tax Management**: Complex tax applicability and inheritance logic
- **Price Calculation**: Automatic total amount calculation (baseAmount - discount)
- **Flexible Search**: Search by ID or name with case-insensitive matching
- **Data Validation**: Comprehensive validation rules and referential integrity
- **RESTful API**: Well-structured endpoints following REST principles

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Node.js** | Runtime environment |
| **Express.js** | Web framework for building RESTful APIs |
| **MongoDB** | NoSQL database for flexible document storage |
| **Mongoose** | ODM for MongoDB with schema validation |
| **dotenv** | Environment variable management |
| **CORS** | Cross-Origin Resource Sharing |
| **Nodemon** | Development auto-reload |

---

## Project Setup

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - Choose one:
  - Local Installation: [Download here](https://www.mongodb.com/try/download/community)
  - Cloud (MongoDB Atlas): [Sign up here](https://www.mongodb.com/cloud/atlas)
- **npm** or **yarn** (comes with Node.js)
- **Postman** (optional, for testing) - [Download here](https://www.postman.com/downloads/)

### Installation Steps

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd Guestara
   ```

2. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Set up environment variables:**

   Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/guestara
   ```

   **For MongoDB Atlas (Cloud):**
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/guestara?retryWrites=true&w=majority
   ```

   Replace `<username>`, `<password>`, and `<cluster>` with your MongoDB Atlas credentials.

5. **Start the server:**

   **Development mode (with auto-reload):**
   ```bash
   npm run dev
   ```

   **Production mode:**
   ```bash
   npm start
   ```

6. **Verify the server is running:**

   You should see:
   ```
   Server is running on port 5000
   MongoDB Connected Successfully
   ```

   The API will be available at: `http://localhost:5000`

### Database Setup

For detailed database setup instructions (MongoDB Atlas or Local MongoDB), see:
- [`backend/DATABASE_SETUP.md`](backend/DATABASE_SETUP.md)

### Testing with Postman

Postman collection files are included in the `backend` directory for easy testing:

1. Import `Guestara_API.postman_collection.json` into Postman
2. Import `Guestara_API_Environment.postman_environment.json`
3. Select "Guestara API Environment" from the environment dropdown
4. Follow the testing workflow in [`backend/POSTMAN_SETUP.md`](backend/POSTMAN_SETUP.md)

---

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Categories Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/categories` | Create a new category |
| GET | `/categories` | Get all categories |
| GET | `/categories/:id` | Get category by ID |
| GET | `/categories/:name` | Get category by name |
| PUT | `/categories/:id` | Update a category |

**Category Schema:**
```json
{
  "name": "String (required)",
  "image": "URL String (required)",
  "description": "String (required)",
  "taxApplicability": "Boolean (required)",
  "tax": "Number (required if taxApplicability is true)",
  "taxType": "String: 'percentage' or 'fixed' (required if tax applicable)"
}
```

### SubCategories Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/subcategories` | Create a new subcategory |
| GET | `/subcategories` | Get all subcategories |
| GET | `/subcategories/category/:categoryId` | Get subcategories by category |
| GET | `/subcategories/:id` | Get subcategory by ID |
| GET | `/subcategories/:name` | Get subcategory by name |
| PUT | `/subcategories/:id` | Update a subcategory |

**SubCategory Schema:**
```json
{
  "name": "String (required)",
  "image": "URL String (required)",
  "description": "String (required)",
  "category": "Category ID (required)",
  "taxApplicability": "Boolean (optional)",
  "tax": "Number (optional)"
}
```

### Items Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/items` | Create a new item |
| GET | `/items` | Get all items |
| GET | `/items/category/:categoryId` | Get items by category |
| GET | `/items/subcategory/:subCategoryId` | Get items by subcategory |
| GET | `/items/search?name=searchTerm` | Search items by name |
| GET | `/items/:id` | Get item by ID |
| GET | `/items/:name` | Get item by name |
| PUT | `/items/:id` | Update an item |

**Item Schema:**
```json
{
  "name": "String (required)",
  "image": "URL String (required)",
  "description": "String (required)",
  "category": "Category ID (required)",
  "subCategory": "SubCategory ID (optional)",
  "taxApplicability": "Boolean (required)",
  "tax": "Number (required if taxApplicability is true)",
  "baseAmount": "Number (required)",
  "discount": "Number (default: 0)",
  "totalAmount": "Number (auto-calculated: baseAmount - discount)"
}
```

### Example Requests

**Create a Category:**
```bash
POST http://localhost:5000/api/categories
Content-Type: application/json

{
  "name": "Beverages",
  "image": "https://example.com/beverages.jpg",
  "description": "All types of beverages",
  "taxApplicability": true,
  "tax": 18,
  "taxType": "percentage"
}
```

**Search Items:**
```bash
GET http://localhost:5000/api/items/search?name=cola
```

For complete API documentation and examples, see [`backend/README.md`](backend/README.md)

---

## Project Structure

```
Guestara/
├── backend/
│   ├── config/
│   │   └── db.js                    # MongoDB connection configuration
│   ├── controllers/
│   │   ├── categoryController.js    # Category CRUD operations
│   │   ├── subCategoryController.js # SubCategory CRUD operations
│   │   └── itemController.js        # Item CRUD operations & search
│   ├── models/
│   │   ├── Category.js              # Category schema & validation
│   │   ├── SubCategory.js           # SubCategory schema & validation
│   │   └── Item.js                  # Item schema & pre-save hooks
│   ├── routes/
│   │   ├── categoryRoutes.js        # Category route definitions
│   │   ├── subCategoryRoutes.js     # SubCategory route definitions
│   │   ├── itemRoutes.js            # Item route definitions
│   │   └── index.js                 # Main router
│   ├── .env                         # Environment variables
│   ├── server.js                    # Express server entry point
│   ├── package.json                 # Dependencies & scripts
│   ├── README.md                    # Backend-specific documentation
│   ├── Guestara_API.postman_collection.json
│   └── Guestara_API_Environment.postman_environment.json
├── ASSIGNMENT_REFLECTION.md         # Detailed assignment answers
└── README.md                        # This file
```

---

## Assignment Questions & Answers

### 1. Which Database You Have Chosen and Why?

**Database Chosen: MongoDB**

MongoDB was selected as the database for this project for the following reasons:

#### Key Reasons:

**1. Flexibility and Schema Evolution**
   - MongoDB's schema-less design allows for easy modification of data structures without requiring migrations
   - Particularly useful for menu items where attributes might evolve over time (e.g., adding new fields like dietary information, allergens, nutritional facts)
   - Allows for rapid iteration during development

**2. Hierarchical Data Structure**
   - MongoDB's document model fits perfectly with the nested structure: **Categories → SubCategories → Items**
   - Documents can naturally represent parent-child relationships using references (`ObjectId`)
   - The `populate()` method in Mongoose makes it easy to join related documents when needed
   - No need for complex JOIN operations that would be required in SQL databases

**3. Performance for Read-Heavy Operations**
   - Menu systems are primarily read-heavy (customers frequently browse menus)
   - MongoDB's indexing capabilities provide fast query performance:
     - Indexes on `name` fields for quick lookups
     - Indexes on `category` and `subCategory` for efficient filtering
     - Text search indexing for item search functionality
   - Document-based storage means fewer queries to retrieve complete item information

**4. Scalability**
   - MongoDB can easily scale horizontally as the menu grows
   - Sharding capabilities for handling large datasets across multiple servers
   - Well-suited for cloud deployments (MongoDB Atlas)
   - Can handle millions of menu items across multiple restaurant chains

**5. Mongoose ODM Benefits**
   - Schema validation ensures data integrity despite MongoDB's flexibility
   - Middleware hooks (like the `pre-save` hook for calculating `totalAmount`)
   - Type safety and built-in validation reduce errors
   - Easy relationship management with `populate()`
   - Virtual fields for computed properties

**6. Developer Experience**
   - JSON-like documents are intuitive and easy to work with in Node.js
   - Perfect fit for JavaScript/Node.js ecosystem
   - Faster development cycle with less schema rigidity
   - MongoDB aggregation pipeline for complex queries if needed

#### Alternative Considered: PostgreSQL

While PostgreSQL is excellent for relational data, MongoDB was chosen because:
- Menu data doesn't require complex transactions across multiple tables
- The hierarchical structure is more naturally represented as documents
- Less need for referential integrity constraints (categories rarely get deleted)
- Faster development cycle without rigid schema requirements
- Better alignment with Node.js/JavaScript ecosystem

---

### 2. Three Things Learned From This Assignment

#### Learning 1: Complex Relationship Management and Data Integrity

I learned how to properly manage hierarchical relationships in MongoDB while maintaining data integrity:

**Key Concepts:**
- **Referential Integrity**: Ensuring SubCategories belong to valid Categories, and Items belong to valid Categories/SubCategories
- **Validation Logic**: Implementing complex validation rules:
  - Tax is required when `taxApplicability` is true
  - Discount cannot exceed `baseAmount`
  - Tax type must be 'percentage' or 'fixed'
- **Cascade Validation**: Verifying parent-child relationships when creating/updating items

**Example from Code:**
```javascript
// Verifying SubCategory belongs to Category
const parentSubCategory = await SubCategory.findById(subCategory);
if (parentSubCategory.category.toString() !== category) {
  return res.status(400).json({
    success: false,
    message: 'SubCategory does not belong to the specified category'
  });
}
```

**What I Learned:**
- How to validate relationships across multiple collections
- Importance of checking data consistency at the application layer
- How to provide clear error messages for validation failures

---

#### Learning 2: Mongoose Middleware and Pre-Save Hooks

I learned how to use Mongoose middleware to automatically calculate derived fields and maintain data consistency:

**Key Concepts:**
- **Pre-Save Hooks**: Automatically calculating `totalAmount = baseAmount - discount` before saving
- **Conditional Validation**: Using function-based required fields (tax is required only when `taxApplicability` is true)
- **Schema Design**: Balancing between storing calculated values vs. calculating on-the-fly

**Example from Code:**
```javascript
itemSchema.pre('save', function(next) {
  // Automatically calculate total amount
  this.totalAmount = Math.max(0, this.baseAmount - this.discount);
  next();
});

// Conditional validation
const itemSchema = new mongoose.Schema({
  tax: {
    type: Number,
    required: function() {
      return this.taxApplicability === true;
    },
    min: 0
  }
});
```

**What I Learned:**
- How to use Mongoose hooks to maintain data consistency automatically
- When to use pre-save hooks vs. post-save hooks
- How to implement conditional validation based on other field values
- Benefits of storing calculated values for performance vs. computing on-the-fly

---

#### Learning 3: Flexible Query Parameters and Search Implementation

I learned how to implement flexible API endpoints that can accept both IDs and names for resource lookup:

**Key Concepts:**
- **Dual Lookup**: Creating endpoints that can find resources by both ID and name
- **Case-Insensitive Search**: Implementing regex-based search that works regardless of case
- **Query Optimization**: Using indexes to improve search performance
- **Pattern Matching**: Using regex to detect valid MongoDB ObjectIds

**Example from Code:**
```javascript
// Check if identifier is a valid MongoDB ObjectId
const isObjectId = /^[0-9a-fA-F]{24}$/.test(identifier);

let item;
if (isObjectId) {
  item = await Item.findById(identifier);
} else {
  // Case-insensitive name search
  item = await Item.findOne({
    name: new RegExp(`^${identifier}$`, 'i')
  });
}

// Search functionality with partial matching
const items = await Item.find({
  name: { $regex: searchTerm, $options: 'i' }
});
```

**What I Learned:**
- How to build flexible APIs that accept multiple types of identifiers
- Regex patterns for MongoDB ObjectId validation
- Case-insensitive search implementation in MongoDB
- Performance implications of regex searches and importance of indexes

---

### 3. What Was the Most Difficult Part of the Assignment?

The **most difficult part** was managing the **complex tax inheritance logic and validation** across the three-tier hierarchy (Category → SubCategory → Item).

#### Specific Challenges:

**1. Tax Inheritance Rules**
   - SubCategories can inherit tax from parent Category if not specified
   - Items can have their own tax or inherit from parent Category/SubCategory
   - Determining when to use inherited vs. explicit tax values
   - Handling updates where `taxApplicability` might change

**2. Conditional Validation Complexity**
   - Tax value is required when `taxApplicability` is true, but not when false
   - This required custom validation functions in Mongoose schemas:
     ```javascript
     tax: {
       type: Number,
       required: function() {
         return this.taxApplicability === true;
       }
     }
     ```
   - Handling edge cases where `taxApplicability` is toggled but tax value isn't provided
   - Ensuring tax type is provided when tax is applicable

**3. Update Operation Complexity**
   - When updating an item, need to check if the new `taxApplicability` requires a tax value
   - Partial updates mean some fields might not be provided in the request
   - Need to check both new values and existing values:
     ```javascript
     const finalTaxApplicability = taxApplicability !== undefined
       ? taxApplicability
       : item.taxApplicability;

     if (finalTaxApplicability && !tax && !item.tax) {
       return res.status(400).json({
         success: false,
         message: 'Tax is required when taxApplicability is true'
       });
     }
     ```

**4. Data Consistency**
   - Ensuring that when a SubCategory is created without tax info, it properly inherits from Category
   - Making sure Items can override inherited tax values
   - Maintaining consistency when updating parent entities (what happens to child taxes?)

**Why This Was Difficult:**
- Required careful consideration of all possible scenarios (create, update, toggle flags)
- Had to balance between enforcing validation and allowing flexibility
- Needed to handle both required and optional fields with conditional logic
- Edge cases were numerous and not immediately obvious

**How I Addressed It:**
- Thorough testing of all edge cases
- Clear error messages to help identify validation issues
- Defensive programming with multiple validation checks
- Documented assumptions and behaviors in code comments

---

### 4. What Would You Have Done Differently Given More Time?

Given more time, I would implement the following improvements to make this a production-ready system:

#### 1. Implement Proper Tax Inheritance Logic

**Current State:** Tax inheritance is partially implemented but not fully automated

**Improvements:**
- Create a service layer that automatically calculates inherited tax values
- Implement a `getEffectiveTax()` method that traverses the hierarchy to find applicable tax
- Add virtual fields in Mongoose schemas to automatically return effective tax values
- Ensure tax inheritance works consistently across all CRUD operations

**Example Implementation:**
```javascript
// In SubCategory model
subCategorySchema.virtual('effectiveTax').get(async function() {
  if (this.tax !== undefined && this.tax !== 0) {
    return { tax: this.tax, source: 'subcategory' };
  }
  const category = await Category.findById(this.category);
  return { tax: category.tax, source: 'category' };
});
```

---

#### 2. Add Comprehensive Error Handling and Validation Middleware

**Current State:** Error handling is done in each controller, leading to code duplication

**Improvements:**
- Create centralized error handling middleware
- Implement request validation using `express-validator` or `joi`
- Create custom error classes for better error categorization
- Add input sanitization to prevent injection attacks
- Implement consistent error response format

**Example:**
```javascript
// Centralized error handler
const errorHandler = (err, req, res, next) => {
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Validation Error',
      errors: formatValidationErrors(err)
    });
  }
  // Handle other error types...
};

// Request validation middleware
const validateItem = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('baseAmount').isNumeric().withMessage('Base amount must be a number'),
  // ... more validations
];
```

---

#### 3. Add Unit and Integration Tests

**Current State:** No tests implemented

**Improvements:**
- Write unit tests for controllers using Jest or Mocha
- Create integration tests for API endpoints
- Test database operations with a test database (in-memory MongoDB)
- Implement test coverage reporting (target: 80%+ coverage)
- Add tests for edge cases (tax inheritance, validation rules, etc.)
- Set up CI/CD pipeline to run tests automatically

**Example Test Structure:**
```javascript
describe('Item Controller', () => {
  describe('POST /api/items', () => {
    it('should create item with valid data', async () => {
      // Test implementation
    });

    it('should reject item if discount exceeds baseAmount', async () => {
      // Test implementation
    });

    it('should calculate totalAmount correctly', async () => {
      // Test implementation
    });
  });
});
```

---

#### 4. Implement Authentication and Authorization

**Current State:** All endpoints are public

**Improvements:**
- Add JWT-based authentication
- Implement role-based access control (RBAC):
  - **Admin**: Full CRUD access
  - **Staff**: Can view and update items
  - **Customer**: Read-only access
- Protect sensitive endpoints (create, update, delete require authentication)
- Add rate limiting to prevent abuse
- Implement API key management for third-party integrations

---

#### 5. Add Pagination, Filtering, and Sorting

**Current State:** All items are returned in a single response

**Improvements:**
- Implement cursor-based or offset-based pagination
- Add filtering options (by category, price range, tax applicability, etc.)
- Implement sorting options (by name, price, date created)
- Add response metadata (total count, page info, hasMore flag)
- Optimize queries for large datasets

**Example:**
```javascript
GET /api/items?page=1&limit=10&sort=name&category=123&minPrice=10&maxPrice=100

Response:
{
  "success": true,
  "data": [...],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalItems": 50,
    "limit": 10,
    "hasMore": true
  }
}
```

---

#### 6. Improve Database Schema Design

**Improvements:**
- **Soft Delete**: Add `isDeleted` flag instead of hard deletes for data recovery
- **Audit Trail**: Add `createdBy`, `updatedBy` fields for tracking changes
- **Data Versioning**: Implement versioning for audit trails and rollback capability
- **Compound Indexes**: Add composite indexes for frequently queried field combinations
- **Denormalization**: Store category/subcategory names in items for faster reads (trade-off: consistency vs. performance)

**Example:**
```javascript
const itemSchema = new mongoose.Schema({
  // ... existing fields
  isDeleted: { type: Boolean, default: false },
  deletedAt: Date,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  version: { type: Number, default: 1 }
});

// Compound index for common queries
itemSchema.index({ category: 1, isDeleted: 1 });
```

---

#### 7. Add API Documentation with Swagger/OpenAPI

**Improvements:**
- Implement Swagger/OpenAPI specification
- Generate interactive API documentation
- Add JSDoc comments to all functions
- Include example requests/responses
- Auto-generate documentation from code annotations
- Host documentation at `/api-docs` endpoint

---

#### 8. Implement Caching Layer

**Improvements:**
- Add Redis caching for frequently accessed data
- Cache category/subcategory lists (rarely change)
- Cache popular menu items
- Implement cache invalidation strategies (time-based, event-based)
- Add cache headers for HTTP caching
- Improve response times from ~200ms to ~20ms for cached data

---

#### 9. Add Logging and Monitoring

**Improvements:**
- Implement structured logging using Winston or Pino
- Add request/response logging middleware
- Log database queries for debugging
- Set up error tracking (Sentry, Rollbar)
- Add performance monitoring (New Relic, Datadog)
- Create health check endpoint (`/health`)
- Monitor API metrics (response time, error rate, throughput)

---

#### 10. Improve Code Organization and Architecture

**Improvements:**
- **Service Layer**: Separate business logic from controllers
- **Repository Pattern**: Abstract database operations
- **Dependency Injection**: Make code more testable
- **Constants File**: Extract magic numbers and strings
- **DTO Pattern**: Data Transfer Objects for request/response
- **Validation Layer**: Separate validation logic

**Example Structure:**
```
backend/
├── config/
├── controllers/
├── services/          # Business logic
├── repositories/      # Database operations
├── middleware/        # Custom middleware
├── validators/        # Request validation
├── utils/            # Helper functions
├── constants/        # Constants and enums
└── types/            # TypeScript types (if using TS)
```

---

## Summary

This assignment provided valuable hands-on experience in:

- Building RESTful APIs with Express.js and Node.js
- Working with MongoDB and Mongoose ODM
- Managing complex hierarchical data relationships
- Implementing data validation and error handling
- Understanding trade-offs between different database choices
- Designing scalable backend architectures

The project demonstrates a solid understanding of:
- Node.js backend development
- MongoDB document modeling
- API design principles
- Data validation and integrity
- CRUD operations and routing

**Total Development Time:** Approximately 12-15 hours

**Key Achievement:** Successfully implemented a fully functional menu management system with complex validation rules and hierarchical relationships.

---

## License

ISC

---

## Contact

For questions or feedback about this assignment, please contact the developer.

---

**Assignment Completed By:** Vedang
**Date:** November 2025
**Version:** 1.0.0
