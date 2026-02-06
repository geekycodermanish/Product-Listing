# Forgot Password API Test Examples

## Using cURL

### 1. Request Password Reset OTP
```bash
curl -X POST http://localhost:3000/api/v1/users/forgot-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com"
  }'
```

### 2. Reset Password with OTP
```bash
curl -X POST http://localhost:3000/api/v1/users/reset-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "otp": "123456",
    "newPassword": "newSecurePassword123"
  }'
```

## Using JavaScript/Fetch

### 1. Request Password Reset OTP
```javascript
const response = await fetch('http://localhost:3000/api/v1/users/forgot-password', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'user@example.com'
  })
});

const data = await response.json();
console.log(data);
```

### 2. Reset Password with OTP
```javascript
const response = await fetch('http://localhost:3000/api/v1/users/reset-password', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'user@example.com',
    otp: '123456',
    newPassword: 'newSecurePassword123'
  })
});

const data = await response.json();
console.log(data);
```

## Expected Responses

### Success Response (Forgot Password)
```json
{
  "status": "success",
  "message": "OTP sent successfully to your email",
  "data": {}
}
```

### Success Response (Reset Password)
```json
{
  "status": "success",
  "message": "Password reset successfully",
  "data": {}
}
```

### Error Response (Rate Limited)
```json
{
  "status": "error",
  "message": "Too many OTP requests. Please try again after 1 hour"
}
```

### Error Response (Invalid OTP)
```json
{
  "status": "error",
  "message": "Invalid or expired OTP"
}
```

## Testing Flow
1. First register a user or use an existing user's email
2. Call the forgot-password endpoint with the user's email
3. Check your email for the 6-digit OTP
4. Call the reset-password endpoint with email, OTP, and new password
5. Try logging in with the new password