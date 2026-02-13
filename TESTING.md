# Testing Guide

This guide explains how to test the Company Equipment Tracker application to ensure it meets all requirements.

## 1. Prerequisites
- Ensure the Backend is running: `npm run dev` (in `server/`)
- Ensure the Frontend is running: `npm run dev` (in `client/`)
- Ensure Database is Seeded: `node seed.js` (in `server/`)

## 2. Admin Workflow Test
**Goal**: Verify Admin can manage equipment and requests.

1.  **Login as Admin**:
    -   Go to `http://localhost:5173/login`
    -   Username: `admin`
    -   Password: `admin123`
    -   Click "Login".
2.  **Verify Dashboard**:
    -   You should see "Welcome, admin (admin)".
    -   You should see the "Add New Equipment" form.
3.  **Add Equipment**:
    -   Enter Name: `Test Mouse`
    -   Description: `Wireless Mouse`
    -   Quantity: `5`
    -   Click "Add Equipment".
    -   **Result**: The new equipment should appear in the list below.
4.  **Manage Requests** (Requires a User request - see below):
    -   If a pending request exists, you should see "Approve" and "Reject" buttons.
    -   Click "Approve".
    -   **Result**: Status should change to "approved".

## 3. User Workflow Test
**Goal**: Verify Users can view and request equipment.

1.  **Register as User**:
    -   Go to `http://localhost:5173/register`
    -   Enter Username: `employee1`
    -   Enter Password: `password123`
    -   Select Role: `User`
    -   Click "Sign up".
    -   **Result**: Alert "Registration successful!", redirects to Login.
2.  **Login**:
    -   Login with: `employee1` / `password123`.
3.  **Request Equipment**:
    -   View the Equipment List (Note: You should NOT see the "Add Equipment" form).
    -   Find an item with status "available".
    -   Click "Request".
    -   **Result**: Alert "Request sent!".
4.  **Check Request Status**:
    -   Look at the "Requests" section.
    -   You should see your request with status "pending".

## 4. Debugging & Security Checks
-   **Part B (Frontend)**: Verify that searching in the refactored component (if integrated) doesn't span thousands of requests.
-   **Part C (Backend)**: Try to inject SQL via the API (e.g., `?category=' OR 1=1`). It should fail or return a clear error, not leak data.
