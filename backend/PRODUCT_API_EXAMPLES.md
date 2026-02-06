# Product API Examples

## Base URL
```
http://localhost:3000/api/products
```

## 1. Get All Products (Product Listing API with Pagination)
```bash
GET /api/products
GET /api/products?page=1&limit=10

# Query Parameters:
# page: Page number (default: 1, min: 1)
# limit: Items per page (default: 10, min: 1, max: 100)

# Response format:
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {
    "success": true,
    "count": 10,
    "totalCount": 25,
    "pagination": {
      "currentPage": 1,
      "totalPages": 3,
      "limit": 10,
      "hasNextPage": true,
      "hasPrevPage": false,
      "nextPage": 2,
      "prevPage": null
    },
    "data": [
      {
        "_id": "product_id",
        "title": "Sample Product",
        "description": "Product description",
        "price": 99.99,
        "rating": 4.5,
        "image": "/uploads/products/product-1640995200000-123456789.jpg",
        "isDeleted": false,
        "deletedAt": null,
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

## 2. Create Product (with File Upload)
```bash
POST /api/products
Content-Type: multipart/form-data

# Form Data:
title: "Wireless Headphones"
description: "High-quality wireless headphones with noise cancellation"
price: 199.99
rating: 4.5
image: [FILE] (image file: jpeg, jpg, png, webp - max 2MB)

# Response:
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "product": {
      "_id": "product_id",
      "title": "Wireless Headphones",
      "description": "High-quality wireless headphones with noise cancellation",
      "price": 199.99,
      "rating": 4.5,
      "image": "/uploads/products/product-1640995200000-123456789.jpg",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

## 3. Get Single Product
```bash
GET /api/products/:id

# Response:
{
  "success": true,
  "message": "Product retrieved successfully",
  "data": {
    "product": {
      "_id": "product_id",
      "title": "Wireless Headphones",
      "description": "High-quality wireless headphones with noise cancellation",
      "price": 199.99,
      "rating": 4.5,
      "image": "/uploads/products/product-1640995200000-123456789.jpg",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

## 4. Update Product (with Optional File Upload)
```bash
PUT /api/products/:id
Content-Type: multipart/form-data

# Form Data (all optional):
title: "Premium Wireless Headphones"
price: 249.99
rating: 4.8
image: [FILE] (optional - new image file)

# Response:
{
  "success": true,
  "message": "Product updated successfully",
  "data": {
    "product": {
      "_id": "product_id",
      "title": "Premium Wireless Headphones",
      "description": "High-quality wireless headphones with noise cancellation",
      "price": 249.99,
      "rating": 4.8,
      "image": "/uploads/products/product-1640995800000-987654321.jpg",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T12:00:00.000Z"
    }
  }
}
```

## 5. Soft Delete Product
```bash
DELETE /api/products/:id

# Response:
{
  "success": true,
  "message": "Product deleted successfully",
  "data": {}
}
```

## 6. Get Deleted Products (Admin with Pagination)
```bash
GET /api/products/deleted/all
GET /api/products/deleted/all?page=1&limit=5

# Query Parameters:
# page: Page number (default: 1, min: 1)
# limit: Items per page (default: 10, min: 1, max: 100)

# Response:
{
  "success": true,
  "message": "Deleted products retrieved successfully",
  "data": {
    "success": true,
    "count": 5,
    "totalCount": 12,
    "pagination": {
      "currentPage": 1,
      "totalPages": 3,
      "limit": 5,
      "hasNextPage": true,
      "hasPrevPage": false,
      "nextPage": 2,
      "prevPage": null
    },
    "data": [
      {
        "_id": "product_id",
        "title": "Deleted Product",
        "description": "This product was deleted",
        "price": 99.99,
        "rating": 4.0,
        "image": "/uploads/products/product-1640995200000-123456789.jpg",
        "isDeleted": true,
        "deletedAt": "2024-01-01T12:00:00.000Z",
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T12:00:00.000Z"
      }
    ]
  }
}
```

## 7. Restore Deleted Product
```bash
PATCH /api/products/:id/restore

# Response:
{
  "success": true,
  "message": "Product restored successfully",
  "data": {
    "product": {
      "_id": "product_id",
      "title": "Restored Product",
      "description": "This product was restored",
      "price": 99.99,
      "rating": 4.0,
      "image": "/uploads/products/product-1640995200000-123456789.jpg",
      "isDeleted": false,
      "deletedAt": null,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T13:00:00.000Z"
    }
  }
}
```

## 8. Permanent Delete Product (Hard Delete)
```bash
DELETE /api/products/:id/permanent

# Response:
{
  "success": true,
  "message": "Product permanently deleted",
  "data": {}
}
```

## Pagination System

### Query Parameters:
- **page**: Page number (default: 1, minimum: 1)
- **limit**: Items per page (default: 10, minimum: 1, maximum: 100)

### Pagination Response:
- **count**: Number of items in current page
- **totalCount**: Total number of items available
- **currentPage**: Current page number
- **totalPages**: Total number of pages
- **hasNextPage**: Boolean indicating if next page exists
- **hasPrevPage**: Boolean indicating if previous page exists
- **nextPage**: Next page number (null if no next page)
- **prevPage**: Previous page number (null if no previous page)

### Examples:
- Get first 10 products: `GET /api/products`
- Get page 2 with 5 items: `GET /api/products?page=2&limit=5`
- Get page 3 with 20 items: `GET /api/products?page=3&limit=20`

## Soft Delete System

### How it works:
- **Soft Delete**: Products are marked as deleted (`isDeleted: true`) but remain in database
- **Listing APIs**: Only show non-deleted products (`isDeleted: false`)
- **Admin APIs**: Can view, restore, or permanently delete soft-deleted products
- **Restore**: Brings back soft-deleted products to active state
- **Hard Delete**: Permanently removes products from database (only for deleted products)

### Delete States:
- **Active**: `isDeleted: false, deletedAt: null`
- **Soft Deleted**: `isDeleted: true, deletedAt: Date`
- **Permanently Deleted**: Removed from database

## File Upload Specifications

### Image Requirements:
- **File Types**: JPEG, JPG, PNG, WebP only
- **File Size**: Maximum 2MB
- **Storage**: Files stored in `/uploads/products/` directory
- **Naming**: `product-<timestamp>-<random>.<ext>`
- **Access**: Images accessible via `/uploads/products/<filename>`

### Form Data Structure:
- Use `multipart/form-data` content type
- Image field name: `image`
- Other fields: `title`, `description`, `price`, `rating`

## Validation Rules

### Create Product:
- `title`: String, 2-200 characters, required, **must be unique** (case-insensitive)
- `description`: String, 10-2000 characters, required  
- `price`: Number, >= 0, required
- `image`: File upload, required (jpeg/jpg/png/webp, max 2MB)
- `rating`: Number, 0-5, optional (defaults to 0)

### Update Product:
- All fields are optional for updates
- Same validation rules apply when fields are provided
- **Title uniqueness** is checked if title is being updated
- At least one field OR image file must be provided
- If new image uploaded, replaces existing image

## Error Responses

### File Upload Errors:
```json
{
  "success": false,
  "message": "Only image files (jpeg, jpg, png, webp) are allowed",
  "error": "MulterError"
}
```

```json
{
  "success": false,
  "message": "File too large",
  "error": "MulterError"
}
```

### Validation Error (400):
```json
{
  "success": false,
  "message": "Product title must be at least 2 characters long",
  "error": "ValidationError"
}
```

### Missing Image (400):
```json
{
  "success": false,
  "message": "Product image is required",
  "error": "ValidationError"
}
```

### Duplicate Title (409):
```json
{
  "success": false,
  "message": "Product with this title already exists",
  "error": "ConflictError"
}
```

### Pagination Errors (400):
```json
{
  "success": false,
  "message": "Page number must be greater than 0",
  "error": "ValidationError"
}
```

```json
{
  "success": false,
  "message": "Limit must be between 1 and 100",
  "error": "ValidationError"
}
```

## Example with cURL

### Create Product:
```bash
curl -X POST http://localhost:3000/api/products \
  -F "title=Wireless Headphones" \
  -F "description=High-quality wireless headphones" \
  -F "price=199.99" \
  -F "rating=4.5" \
  -F "image=@/path/to/image.jpg"
```

### Update Product:
```bash
curl -X PUT http://localhost:3000/api/products/PRODUCT_ID \
  -F "title=Updated Title" \
  -F "price=299.99" \
  -F "image=@/path/to/new-image.jpg"
```

### Soft Delete Product:
```bash
curl -X DELETE http://localhost:3000/api/products/PRODUCT_ID
```

### Get Products with Pagination:
```bash
curl -X GET "http://localhost:3000/api/products?page=2&limit=5"
```

### Get Deleted Products:
```bash
curl -X GET "http://localhost:3000/api/products/deleted/all?page=1&limit=10"
```

### Restore Product:
```bash
curl -X PATCH http://localhost:3000/api/products/PRODUCT_ID/restore
```

### Permanent Delete:
```bash
curl -X DELETE http://localhost:3000/api/products/PRODUCT_ID/permanent
```