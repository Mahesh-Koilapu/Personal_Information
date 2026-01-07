# Personal Digital Vault - Setup Instructions

## Project Overview
A secure MERN stack application for storing personal, financial, and educational information with JWT authentication, MongoDB storage, and document upload capabilities.

---

## Prerequisites

- **Node.js** (v14+) and npm
- **MongoDB Atlas** account (or local MongoDB)
- **Git** (optional)

---

## Installation & Setup

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (already exists)
# Verify these values are set correctly:
# PORT=5000
# MONGO_URI=your_mongodb_connection_string
# JWT_SECRET=your_secret_key
# CLIENT_URL=http://localhost:3000
# NODE_ENV=development

# Start the backend server
npm run dev
# or for production: npm start

# Server should run on: http://localhost:5000
```

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env file (already exists)
# Verify:
# REACT_APP_API_URL=http://localhost:5000/api

# Start the development server
npm start

# Application should open at: http://localhost:3000
```

---

## Project Structure

```
Personal Digital Vault/
├── backend/
│   ├── config/              # Configuration files
│   ├── controllers/
│   │   ├── authController.js         # Auth logic
│   │   └── personalRecordController.js
│   ├── middleware/
│   │   └── authMiddleware.js         # JWT verification
│   ├── models/
│   │   ├── User.js                   # User schema
│   │   └── PersonalRecord.js         # Record schema
│   ├── routes/
│   │   ├── auth.js
│   │   └── personalRecords.js
│   ├── validators/
│   │   └── authValidator.js          # Input validation
│   ├── uploads/                      # File storage
│   ├── .env                          # Environment variables
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── assets/
│   │   │   └── styles.css           # Global styles
│   │   ├── components/
│   │   │   └── PrivateRoute.js      # Protected routes
│   │   ├── context/
│   │   │   └── AuthContext.js       # Auth state management
│   │   ├── pages/
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── DashboardPage.js
│   │   │   ├── RecordsPage.js
│   │   │   └── RecordDetailPage.js
│   │   ├── services/
│   │   │   └── apiService.js        # API client
│   │   ├── App.js
│   │   └── index.js
│   ├── .env
│   ├── .env.example
│   └── package.json
```

---

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Personal Records
- `POST /api/records` - Create new record
- `GET /api/records` - Get all user records
- `GET /api/records/:id` - Get specific record
- `PUT /api/records/:id` - Update record
- `DELETE /api/records/:id` - Delete record
- `POST /api/records/:id/upload` - Upload document

---

## Features

✅ **User Authentication**
- Secure registration with password validation
- JWT-based login
- Token stored in localStorage

✅ **Personal Records Management**
- Create records for: Identity, Financial, Education, Documents
- Edit record details
- Delete records
- View all records by type

✅ **File Upload**
- Upload PDFs and images
- Attach documents to records
- Download stored documents

✅ **Security**
- Password hashing with bcrypt
- JWT authentication
- Input validation (express-validator)
- Rate limiting on auth endpoints
- Sensitive data masking (financial records)
- CORS protection with helmet

✅ **UI/UX**
- Responsive design (mobile-friendly)
- Dashboard with category cards
- Records list with filters
- Detailed record view
- File upload interface

---

## Database Schema

### User Model
```javascript
{
  username: String (unique, 3-32 chars),
  email: String (unique, lowercase),
  password: String (hashed, min 8 chars),
  createdAt: Date
}
```

### PersonalRecord Model
```javascript
{
  user: ObjectId (ref User),
  type: String (identity|financial|education|document),
  data: Mixed (flexible data field),
  documents: [{
    filename: String,
    url: String,
    mimetype: String,
    uploadedAt: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

---

## Security Features

1. **Password Security**
   - Minimum 8 characters
   - Must include uppercase, lowercase, and numbers
   - Hashed with bcryptjs (salt rounds: 12)

2. **JWT Tokens**
   - 7-day expiration
   - Stored in localStorage
   - Verified on protected routes

3. **Input Validation**
   - Email format validation
   - Username format validation
   - Required field checks

4. **Rate Limiting**
   - 5 attempts per 15 minutes for auth endpoints
   - 100 requests per 15 minutes for other endpoints

5. **Data Masking**
   - Financial records show only last 4 digits
   - Account numbers masked as: ****1234
   - Card numbers masked as: ****5678

6. **CORS Protection**
   - Restricted to http://localhost:3000
   - Can be updated in production

---

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/db
JWT_SECRET=your_secure_secret_key
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Testing the Application

### 1. Register a New User
- Go to http://localhost:3000/register
- Enter username, email, password
- Confirm password matches

### 2. Login
- Go to http://localhost:3000/login
- Use registered email and password

### 3. Create Records
- Select category from dashboard
- Fill in details
- Save record

### 4. Upload Documents
- Go to record detail page
- Upload PDF or image file
- Document appears in Attached Documents

### 5. Edit Records
- View record detail
- Click Edit
- Modify fields
- Click Save Changes

---

## Troubleshooting

### MongoDB Connection Error
- Check MONGO_URI in .env is correct
- Ensure MongoDB Atlas cluster is active
- Check IP whitelist allows your IP

### CORS Error
- Verify CLIENT_URL matches frontend URL
- Check backend server is running

### Authentication Failed
- Clear localStorage and retry login
- Check JWT_SECRET is consistent

### File Upload Not Working
- Ensure `uploads/` folder exists in backend
- Check file size is under 10MB
- Verify MIME type is supported

---

## Production Deployment

### Backend (Heroku/AWS)
1. Update MONGO_URI to production database
2. Set strong JWT_SECRET
3. Set NODE_ENV=production
4. Update CLIENT_URL to production frontend
5. Deploy to hosting service

### Frontend (Vercel/Netlify)
1. Update REACT_APP_API_URL to production backend
2. Build: `npm run build`
3. Deploy build folder

---

## Additional Notes

- All user data is isolated by user ID
- Tokens expire after 7 days (auto logout)
- Records are linked to authenticated user
- File uploads stored in backend/uploads/
- CSS is responsive for mobile/tablet/desktop

---

## Support & Issues

For issues or questions:
1. Check console logs (F12 in browser)
2. Verify all .env variables are set
3. Ensure both servers are running
4. Check MongoDB connection status

---

**Last Updated:** January 2026
**MERN Stack Version:** React 18, Node.js 14+, MongoDB 4.4+
