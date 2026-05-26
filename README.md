# 🔐 Secure Password Vault API

A secure RESTful API for managing password vaults with authentication, OTP verification, role-based authorization, and admin management features.

---

# 🚀 Features

- JWT Authentication & Authorization
- OTP Email Verification
- Secure Password Vault Management
- Role-Based Access Control (User / Admin)
- Password Encryption & Secure Storage
- Export Vault Data
- Admin Dashboard APIs
- User Profile Management

---

# 🔑 Authentication & Access Control

- Most routes are protected using **JWT Authentication**
- Admin routes require **Admin privileges**
- OTP verification is required during user registration
- Users can only access their own vault items unless they are admins

---

# 📂 API Routes

---

# 👑 Admin Routes (`adminRoute.js`)

> **Access:** Admin Only

## 1. Get All Users

### `GET /api/admin/users`

Fetch all registered users.

---

## 2. Get All Vault Items

### `GET /api/admin/items`

Retrieve all password vault items from every user.

---

## 3. Set User Role

### `POST /api/admin/set-role`

Change a user's role.

### Request Body

```json
{
  "userId": "68c145fb822a18392b50c981",
  "role": "admin"
}
```

---

## 4. Delete User

### `DELETE /api/admin/users/:userId`

Delete a specific user by ID.

---

# 🔐 Authentication & User Routes (`authRoute.js`)

These routes handle user authentication, registration, verification, and profile management.

---

## 1. Register User

### `POST /api/users/register`

Register a new user account.

### Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "StrongPass123",
  "confirmPassword": "StrongPass123"
}
```

---

## 2. Login User

### `POST /api/users/login`

Authenticate user and return a JWT token.

### Request Body

```json
{
  "email": "john@example.com",
  "password": "StrongPass123"
}
```

---

## 3. Logout User

### `POST /api/users/logout`

Logout the authenticated user and invalidate the session/token.

> **Access:** Authenticated Users Only

---

## 4. Change Password

### `POST /api/users/change-password`

Update the logged-in user password.

### Request Body

```json
{
  "oldPassword": "OldPass123",
  "newPassword": "NewStrongPass456"
}
```

> **Access:** Authenticated Users Only

---

## 5. Get Current User

### `GET /api/users/me`

Retrieve the profile information of the logged-in user.

> **Access:** Authenticated Users Only

---

## 6. Verify OTP

### `POST /api/users/verify-otp`

Verify OTP sent to the user's email during registration.

### Request Body

```json
{
  "email": "mekuannent@gmail.com",
  "otp": "123456"
}
```

---

## 7. Resend OTP

### `POST /api/users/resend-otp`

Resend OTP if expired or not received.

### Request Body

```json
{
  "email": "mekuannent@gmail.com"
}
```

---

# 🔒 Password Vault Routes (`passwordRoute.js`)

> **Access:** All routes require authentication.

These routes allow users to securely manage their password vault.

---

## 1. Create Vault Item

### `POST /api/password`

Create and store a new password vault item.

---

## 2. Get All Vault Items

### `GET /api/password`

Retrieve all vault items belonging to the logged-in user.

---

## 3. Export Vault Data

### `GET /api/password/export`

Export all vault items of the authenticated user.

---

## 4. Get Single Vault Item

### `GET /api/password/:id`

Retrieve a specific vault item.

### Query Parameters

| Parameter | Default | Description |
| ---------- | ------- | ----------- |
| `reveal` | `false` | Password remains hidden |

### Example Response

```json
{
  "id": "68c14640822a18392b50c985",
  "title": "facebook",
  "username": "genico@fb",
  "url": "",
  "notes": "this is the password for facebook created at first time",
  "folder": "facebook",
  "createdAt": "2025-09-10T09:34:56.212Z",
  "updatedAt": "2025-09-10T19:57:54.917Z"
}
```

> Users can only access their own vault items.

---

## 5. Reveal Decrypted Password

### `GET /api/password/:id?reveal=true`

Retrieve a vault item including the decrypted password.

### Query Parameters

| Parameter | Value | Description |
| ---------- | ----- | ----------- |
| `reveal` | `true` | Returns decrypted password |

### Example Response

```json
{
  "id": "68c14640822a18392b50c985",
  "title": "facebook",
  "username": "genico@fb",
  "url": "",
  "notes": "this is the password for facebook created at first time",
  "folder": "facebook",
  "createdAt": "2025-09-10T09:34:56.212Z",
  "updatedAt": "2025-09-10T19:57:54.917Z",
  "password": "212121"
}
```

---

## 6. Update Vault Item

### `PATCH /api/password/:id`

Update a specific vault item.

---

## 7. Delete Vault Item

### `DELETE /api/password/:id`

Delete a specific vault item.

---

# 🛡️ Admin Extended Password Management

Admins can manage all users' vault items.

---

## 1. Get All Vault Items

### `GET /api/password/admin/all`

Retrieve all vault items from all users.

---

## 2. Update Any Vault Item

### `PUT /api/password/admin/:id`

Update any vault item by ID.

---

## 3. Delete Any Vault Item

### `DELETE /api/password/admin/:id`

Delete any vault item by ID.

---

# ⚙️ Security Features

- JWT-Based Authentication
- Password Encryption
- OTP Email Verification
- Role-Based Authorization
- Secure Protected Routes
- User-Specific Data Access
- Admin Access Control

---

# 🧰 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt.js
- Nodemailer

---

# 📌 Notes

- Passwords are securely encrypted before storage
- Users cannot access other users’ vault data
- Admins have full system management privileges
- OTP verification is mandatory during registration

---

# 📄 License

This project is licensed under the MIT License.
