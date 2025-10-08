# Quick Testing Guide - Swim Fest Registration System

## 🚀 Getting Started

### Start Development Server
```bash
npm run dev
```
Server will start at: http://localhost:8080

---

## 👤 User Registration Testing

### Step 1: Navigate to Registration
1. Go to homepage: http://localhost:8080
2. Click "Register Now" button
3. You'll be redirected to `/register`

### Step 2: Fill Registration Form

#### Participant Details (Step 1)
- Student Name: Test Student
- Father's Name: Test Father
- Occupation: Engineer
- Address: Test Address, City
- Phone: 9876543210
- Email: test@email.com (optional)
- Age Group: Select any (e.g., U-8)
- Click "Next"

#### Event Selection (Step 2)
- Select 1-3 swimming events
- Click "Next"

#### Document Upload (Step 3)
- Upload Aadhaar Card (any image file)
- Upload DOB Proof (any image file)
- Click "Next"

#### Payment (Step 4)
- Review payment summary
- Click "Proceed to Payment"
- **QR Code Modal appears**
- Click "I've Completed Payment"
- **UTR Input Modal appears**
- Enter any 12-digit number (e.g., 123456789012)
- Click "Submit Registration"

#### Confirmation (Step 5)
- See Registration ID (format: SWIM12345678)
- Status shows: "Pending Approval"
- Payment Status: "Awaiting Verification"
- Download receipt if needed

---

## 👨‍💼 Admin Testing

### Step 1: Admin Login
1. Go to: http://localhost:8080/admin/login
2. **Default Credentials:**
   - Email: `admin@gmail.com`
   - Password: `admin@9692`
3. Click "Sign In"

### Step 2: View Dashboard
- You'll see 4 stat cards:
  - Total Registrations
  - Pending (should see 1 if you completed user registration)
  - Approved (0)
  - Attended (0)
- Filter tabs: All / Pending / Approved / Attended
- Search box to find registrations

### Step 3: View Registration Details
1. Click on any registration card (or "View Details" button)
2. You'll see:
   - Status badge at top
   - Participant information
   - Event details
   - Payment information (including UTR)
   - Uploaded documents (click to view)
   - Timeline

### Step 4: Approve Registration
1. On a PENDING registration detail page:
2. Yellow alert box will appear with "Approve Registration" button
3. Click "Approve Registration"
4. **Approval Modal appears**
   - Shows regID, amount, UTR
5. Click "Confirm Approval"
6. ✅ Success! Status changes to APPROVED
7. Note the **Invitation ID** (format: INV12345678)
8. Timeline updated with approval timestamp

### Step 5: Mark as Attended
1. Go back to dashboard (click "Back to Dashboard")
2. Click on the APPROVED registration
3. Green alert box appears with "Mark as Attended" button
4. Click "Mark as Attended"
5. ✅ Success! Status changes to ATTENDED
6. Timeline updated with attendance timestamp

---

## 🧪 Test Scenarios

### Scenario 1: Complete Happy Path
```
User Registration → Payment → UTR Entry → 
Admin Login → Approve → Mark Attended
```

### Scenario 2: Multiple Registrations
```
Create 3-5 registrations with different details
Test filtering by status
Test search functionality
```

### Scenario 3: Status Transitions
```
Verify you CANNOT mark as attended before approval
Verify invitation ID only appears after approval
Verify timeline shows all events correctly
```

### Scenario 4: Document Viewing
```
Click on document links in registration detail
Verify documents open in new tab
```

### Scenario 5: CSV Export
```
Create multiple registrations
Go to dashboard
Click "Export CSV"
Verify CSV downloads with all data
```

---

## 🎯 Key Features to Test

### User Side:
- ✅ Multi-step form navigation (back/forward)
- ✅ Form validation
- ✅ Document upload
- ✅ Payment QR generation
- ✅ UTR number collection
- ✅ Receipt download

### Admin Side:
- ✅ Authentication (login/logout)
- ✅ Dashboard statistics
- ✅ Status filtering (All/Pending/Approved/Attended)
- ✅ Search by name/phone/regID/invitationId
- ✅ Registration detail view
- ✅ Document viewing
- ✅ Approve registration (generates invitation ID)
- ✅ Mark attendance
- ✅ CSV export
- ✅ Timeline/audit trail

---

## 🔍 What to Verify

### Status Flow:
```
PENDING → APPROVED → ATTENDED
(Each transition records timestamp and admin email)
```

### Invitation ID:
- Only generated after approval
- Format: INV + last 8 digits of regID
- Visible in dashboard and detail page
- Searchable

### Payment Information:
- UTR number stored correctly
- Payment QR code accessible
- Payment status updates on approval

### Admin Actions:
- Only PENDING can be approved
- Only APPROVED can be marked attended
- ATTENDED registrations are view-only
- All actions are logged with timestamp and admin email

---

## 🐛 Common Issues & Solutions

### Issue: Cannot login as admin
**Solution**: Make sure you've set up Firebase Authentication and added the admin user

### Issue: Documents not uploading
**Solution**: Check Firebase Storage configuration and rules

### Issue: Registration not appearing in dashboard
**Solution**: 
1. Check browser console for errors
2. Verify Firestore document was created
3. Check Firestore security rules

### Issue: Cannot approve registration
**Solution**: Verify you're logged in as admin and registration status is "pending"

---

## 📱 Mobile Testing
Test on different screen sizes:
- Mobile (320px - 480px)
- Tablet (768px - 1024px)
- Desktop (1024px+)

All pages should be responsive and functional.

---

## 🔒 Security Testing

### Test Authentication:
1. Try accessing `/admin/dashboard` without login
   - Should redirect to `/admin/login`
2. Logout and verify redirect works
3. Try accessing admin pages after logout

### Test Authorization:
- Verify only admins can approve/mark attendance
- Verify users cannot access admin pages

---

## ✅ Final Checklist

Before deploying to production:

- [ ] All user registration steps work smoothly
- [ ] UTR collection works correctly
- [ ] Admin can login successfully
- [ ] Dashboard shows correct statistics
- [ ] Status filters work properly
- [ ] Search functionality works
- [ ] Registration approval generates invitation ID
- [ ] Attendance marking works
- [ ] All timestamps are recorded
- [ ] CSV export includes all data
- [ ] Documents are viewable
- [ ] Mobile responsive design works
- [ ] No console errors
- [ ] Firebase security rules are set up
- [ ] Admin credentials are secure

---

## 📞 Support

For issues or questions, contact:
**DREAM TEAM SERVICES**
https://thedreamteamservices.com

---

**Happy Testing! 🎉**
