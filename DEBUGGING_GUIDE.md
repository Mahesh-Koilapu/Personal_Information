# Authentication & Debugging Guide

## Common Issues & Solutions

### 1. **Registration Failed Error**

#### Issue: "Registration failed" with no details
**Causes & Solutions:**
- Check browser console (F12) for detailed error messages
- Check terminal where backend is running for logs
- Verify MongoDB is accessible with the connection string

#### Debug Steps:
```bash
# Check if backend is running
curl http://localhost:5000/health

# Should return:
# {"status":"OK","timestamp":"2026-01-07T..."}

# If MongoDB connection fails, you'll see:
# ❌ MongoDB connection error: ...
```

---

### 2. **Password Validation Errors**

#### Required Password Format:
- ✅ Minimum 8 characters
- ✅ At least 1 uppercase letter (A-Z)
- ✅ At least 1 lowercase letter (a-z)
- ✅ At least 1 number (0-9)

**Example Valid Passwords:**
- `Password123`
- `MyVault2025`
- `Secure@Pass99`

**Example Invalid Passwords:**
- `password` - No uppercase, no numbers
- `PASSWORD123` - No lowercase
- `Pass12` - Only 6 characters

---

### 3. **Email Validation Error**

#### Required Format:
- Valid email format (contains @)
- Example: `user@gmail.com`, `john.doe@company.com`

**Invalid Emails:**
- `user@` - Missing domain
- `user.com` - Missing @
- `user @gmail.com` - Spaces not allowed

---

### 4. **Username Validation Error**

#### Requirements:
- Minimum 3 characters
- Maximum 32 characters
- Can contain: letters, numbers, underscores (_), hyphens (-)

**Valid Usernames:**
- `john_doe`
- `user123`
- `my-account`

**Invalid Usernames:**
- `ab` - Too short
- `user@123` - Contains invalid character (@)
- `user name` - Space not allowed

---

### 5. **MongoDB Connection Error**

#### Error: "MongoDB connection error"

**Solution 1: Check Connection String**
```
Open backend/.env
Verify MONGO_URI is correct format:
mongodb+srv://username:password@cluster.mongodb.net/dbname
```

**Solution 2: MongoDB Atlas**
1. Login to MongoDB Atlas
2. Go to Clusters → Connect
3. Copy connection string
4. Replace username and password
5. Add database name at end

**Solution 3: IP Whitelist**
1. Go to MongoDB Atlas → Network Access
2. Click "Add IP Address"
3. Add your IP or allow all (0.0.0.0/0)
4. Click Confirm

**Solution 4: Test Connection**
```bash
# Install mongosh (MongoDB client)
npm install -g mongosh

# Test connection
mongosh "mongodb+srv://username:password@cluster.mongodb.net/test"
```

---

### 6. **"User Already Exists" Error**

**Solutions:**
1. Use a different email address
2. Use a different username
3. Check if account exists from previous registration
4. Reset your MongoDB database:
   ```bash
   # Connect to MongoDB and drop users collection
   db.users.deleteMany({})
   ```

---

### 7. **Login Failed - Invalid Credentials**

**Troubleshooting:**
1. Verify email is correct (case-insensitive)
2. Verify password is exactly as registered
3. Check if account was actually registered (see "User Already Exists")
4. Clear browser localStorage and try again:
   ```javascript
   // In browser console (F12)
   localStorage.clear();
   ```

---

### 8. **CORS Error**

#### Error: "Access to XMLHttpRequest blocked by CORS policy"

**Solution:**
```
Check backend/.env:
CLIENT_URL=http://localhost:3000

If frontend runs on different port:
CLIENT_URL=http://localhost:YOUR_PORT
```

---

### 9. **Request Timeout**

**Solutions:**
1. Check if backend is running: `npm run dev`
2. Check if frontend is running: `npm start`
3. Verify ports:
   - Backend: http://localhost:5000
   - Frontend: http://localhost:3000
4. Check firewall isn't blocking ports

---

## Debugging with Browser Console

### Check for Errors (Press F12)
```javascript
// In browser Console tab, look for red error messages
// Click on error to see details

// Example error output:
// POST http://localhost:5000/api/auth/register 400 (Bad Request)
// Error: {"message":"Username must be between 3 and 32 characters"}
```

---

## Debugging with Backend Logs

### View Detailed Logs
Terminal where `npm run dev` is running shows:
```
GET /health
POST /api/auth/register
❌ MongoDB connection error: connect ECONNREFUSED 127.0.0.1:27017
```

### Enable More Detailed Logging
Edit `backend/server.js` and add after line 40:
```javascript
app.use((req, res, next) => {
  console.log('Request body:', req.body);
  next();
});
```

---

## Network Request Debugging

### Using Browser DevTools
1. Open DevTools (F12)
2. Go to "Network" tab
3. Try to register/login
4. Click on the request (POST /api/auth/register)
5. Check:
   - **Request Tab**: See what data was sent
   - **Response Tab**: See what error was returned
   - **Headers Tab**: See status code

### Example Response:
```json
{
  "message": "Password must contain uppercase, lowercase, and numeric characters"
}
```

---

## Testing Registration Flow

### Step-by-Step Test:
```
1. Open http://localhost:3000/register
2. Enter:
   - Username: testuser123
   - Email: test@gmail.com
   - Password: TestPassword123
   - Confirm: TestPassword123
3. Click Register
4. Open Browser DevTools (F12)
5. Check Console for any errors
6. Check Network tab for response
```

---

## Testing Login Flow

### Step-by-Step Test:
```
1. Go to http://localhost:3000/login
2. Enter email and password from registration
3. Should redirect to dashboard (/)
4. If not, check error message displayed
```

---

## Database Validation

### Check if User was Created
```bash
# Using MongoDB Compass (GUI)
1. Connect with MONGO_URI from .env
2. Navigate to database
3. Go to "users" collection
4. Should see registered user

# Using mongosh (CLI)
mongosh "mongodb+srv://user:pass@cluster.mongodb.net/db"
db.users.find().pretty()
```

---

## Clear All Data & Start Fresh

### Option 1: Delete Collection
```javascript
// In MongoDB Compass
Collections → users → Delete
```

### Option 2: Delete Records
```bash
mongosh "your_connection_string"
db.users.deleteMany({})
db.personalrecords.deleteMany({})
exit
```

### Option 3: Clear Local Storage (Frontend)
```javascript
// In browser console (F12)
localStorage.clear()
```

---

## Common Error Messages

| Error | Cause | Fix |
|-------|-------|-----|
| "Registration failed" | Validation or DB error | Check console logs |
| "User already exists" | Email/username taken | Use different email |
| "Invalid credentials" | Wrong password | Check password is correct |
| "MongoDB connection error" | DB connection failed | Check MONGO_URI in .env |
| "Too many login attempts" | Rate limited | Wait 15 minutes |
| "CORS error" | Frontend/backend mismatch | Check CLIENT_URL |
| "All fields required" | Missing field | Fill all form fields |

---

## Performance Tips

### Improve Load Times:
1. Clear browser cache: Ctrl+Shift+Del (Windows) / Cmd+Shift+Del (Mac)
2. Restart backend server: Stop (Ctrl+C) and `npm run dev`
3. Restart frontend: Stop (Ctrl+C) and `npm start`
4. Close and reopen browser tab

---

## Support Information

### Check These First:
1. ✅ MongoDB is running and accessible
2. ✅ Backend server is running (`npm run dev`)
3. ✅ Frontend dev server is running (`npm start`)
4. ✅ No typos in email/password
5. ✅ Check browser console for errors (F12)
6. ✅ Check backend terminal for logs

### If Still Having Issues:
1. Check all logs carefully for error messages
2. Verify all environment variables in .env files
3. Test MongoDB connection directly
4. Try clearing all browser data and start fresh
5. Verify credentials match exactly (case-sensitive password)

