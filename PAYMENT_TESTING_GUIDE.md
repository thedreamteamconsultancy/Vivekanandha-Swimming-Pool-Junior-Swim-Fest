# 🧪 Payment System Testing Guide

## 🎯 Pre-Test Setup

### 1. Start Development Server:
```bash
cd "c:\Users\chala\OneDrive\Desktop\New folder\form\swim-fest-register"
npm run dev
```

### 2. Open Browser:
- Go to: `http://localhost:5173`
- Navigate to Registration form

---

## ✅ Test Scenarios

### **Test 1: Dynamic Amount Calculation**

#### Steps:
1. Navigate to registration form
2. Fill participant details (name, age, phone, etc.)
3. Go to Event Selection step
4. **Select 1 event** (e.g., "Free Style - 40 mts")

#### Expected Result:
- ✅ Payment summary shows:
  - Registration Fee: ₹100
  - Event Fees: ₹100 (1 event × ₹100)
  - **Total: ₹200**
  - Badge: "Non-Editable"

5. **Select 2nd event** (e.g., "Back Stroke - 40 mts")

#### Expected Result:
- ✅ Payment summary updates to:
  - Registration Fee: ₹100
  - Event Fees: ₹200 (2 events × ₹100)
  - **Total: ₹300**
  - Both events listed individually

6. **Deselect an event**

#### Expected Result:
- ✅ Amount immediately updates back to ₹200

---

### **Test 2: Payment Summary Card**

#### Steps:
1. With 2 events selected
2. Scroll to Payment Summary section

#### Expected Result:
- ✅ Card shows:
  ```
  💳 Payment Summary
  
  Registration Fee                      ₹100
  Base registration charge
  
  Event Fees                            ₹200
  2 events × ₹100
  
    1. Free Style - 40 mts              ₹100
    2. Back Stroke - 40 mts             ₹100
  
  ────────────────────────────────────────
  
  Total Amount to Pay                   ₹300
  🛡️ Amount is locked & verified
  [Non-Editable] badge visible
  ```

---

### **Test 3: Payment Modal - QR Code**

#### Steps:
1. Click **"Proceed to Payment"** button
2. Payment modal opens

#### Expected Result:
- ✅ Modal displays:
  - Title: "Complete Your Payment"
  - Registration ID shown (e.g., SWIM1234567890abc)
  - **Secure Payment Amount** card:
    - Large ₹300 display
    - Badge: "Non-Editable • Auto-Calculated"
    - ShieldCheck icon
  - **QR Code section:**
    - QR code loads (400×400 pixels)
    - Text: "Scan with any UPI app"
    - Clear and scannable
  - **Payment Details:**
    - Pay To: Killi Uma Maheswari
    - UPI ID: 6303075443@upi
    - Phone: 6303075443
    - Purpose: Swim Fest Registration

---

### **Test 4: QR Code Scanning (If you have a phone)**

#### Steps:
1. Open any UPI app on phone (Google Pay, PhonePe, Paytm, etc.)
2. Click "Scan QR" option
3. Scan the QR code from screen

#### Expected Result:
- ✅ UPI app opens payment screen
- ✅ Recipient: **Killi Uma Maheswari**
- ✅ UPI ID: **6303075443@upi**
- ✅ Amount: **₹300** (locked, cannot edit)
- ✅ Note: "Swim Fest Registration SWIM..."

---

### **Test 5: Open UPI App Button (Mobile Test)**

#### Steps:
1. On mobile device, open registration form
2. Go through to payment step
3. Click **"📱 Open UPI App & Pay ₹300"** button

#### Expected Result:
- ✅ UPI app opens automatically
- ✅ Shows app picker if multiple UPI apps installed
- ✅ Amount pre-filled: ₹300
- ✅ Recipient pre-filled: Killi Uma Maheswari
- ✅ Cannot edit amount
- ✅ Can complete payment

---

### **Test 6: Copy UPI Link Function**

#### Steps:
1. In payment modal
2. Click **"📋 Copy UPI Link"** button

#### Expected Result:
- ✅ Toast notification shows: "Copied! UPI link copied to clipboard"
- ✅ Button icon changes from Copy to Check (✓)
- ✅ Icon reverts back after 2 seconds
- ✅ Clipboard contains:
  ```
  upi://pay?pa=6303075443@upi&pn=Killy%20Uma%20Maheswari&am=300.00&cu=INR&tn=Swim%20Fest%20Registration%20SWIM...
  ```

#### Verify Clipboard:
1. Open UPI app manually
2. Find "Enter UPI ID" or "Pay by UPI ID" option
3. Paste the copied link
4. Verify details match

---

### **Test 7: UTR Entry Modal**

#### Steps:
1. Click **"✅ I've Completed Payment"** button
2. UTR modal opens

#### Expected Result:
- ✅ Modal shows:
  - Title: "Payment Verification"
  - Green checkmark: "✅ Payment Initiated!"
  - **Registration ID:** SWIM... (matches previous)
  - **Amount Paid:** ₹300
  - **UTR Input field:**
    - Label: "UTR / Transaction ID *"
    - Placeholder: "e.g., 402418265394"
    - Required field
  - **Instructions section:**
    - ℹ️ Info icon
    - "Where to find UTR/Transaction ID:"
    - 4 bullet points with clear steps
  - **Buttons:**
    - Cancel (secondary)
    - ✅ Submit Registration (primary, disabled if empty)

---

### **Test 8: UTR Input Validation**

#### Steps:
1. In UTR modal
2. Leave input empty
3. Try to click "Submit Registration"

#### Expected Result:
- ✅ Submit button is **disabled** (greyed out)
- ✅ Cannot click

4. Enter test UTR: `402418265394`

#### Expected Result:
- ✅ Submit button becomes **enabled** (blue)
- ✅ Can click

5. Click **"✅ Submit Registration"**

#### Expected Result:
- ✅ Registration submitted to Firebase
- ✅ Modal closes
- ✅ Confirmation step shown
- ✅ Success message displayed

---

### **Test 9: Firebase Data Verification**

#### Steps:
1. After submitting registration
2. Go to Firebase Console
3. Navigate to Firestore Database
4. Find the registration document

#### Expected Result:
- ✅ Document exists with Registration ID
- ✅ Fields present:
  - `paymentUTR`: "402418265394"
  - `paymentStatus`: "awaiting_verification"
  - `status`: "pending"
  - `totalAmount`: 300
  - `registrationFee`: 100
  - `eventFees`: 200
  - `registrationId`: "SWIM..."
  - `selectedEvents`: [array of 2 events]
  - `createdAt`: timestamp

---

### **Test 10: Security Features**

#### Steps:
1. Throughout the payment flow
2. Look for security indicators

#### Expected Result:
- ✅ **No amount input field** anywhere
- ✅ **"Non-Editable" badges** visible
- ✅ **ShieldCheck icons** (🛡️) present
- ✅ **Alert boxes** with security messages:
  - "⚠️ Important: After payment, enter your UTR..."
- ✅ **Amount locked** in UPI link
- ✅ **Recipient fixed** (cannot be changed)
- ✅ **Registration ID** unique each time

---

### **Test 11: Responsive Design (Mobile)**

#### Steps:
1. Open registration on mobile device
2. Or use browser DevTools (F12 → Device Toolbar)
3. Select mobile view (e.g., iPhone 12)
4. Go through payment flow

#### Expected Result:
- ✅ Payment summary card fits screen
- ✅ QR code visible and sized properly
- ✅ Buttons are touch-friendly (minimum 44px)
- ✅ Text is readable (not too small)
- ✅ Modal fits on screen (no overflow)
- ✅ "Open UPI App" button prominent
- ✅ No horizontal scrolling

---

### **Test 12: Responsive Design (Desktop)**

#### Steps:
1. Open registration on desktop browser
2. Full screen view
3. Go through payment flow

#### Expected Result:
- ✅ Payment summary card well-positioned
- ✅ Large QR code (400×400) clear
- ✅ Modal centered on screen
- ✅ All text easily readable
- ✅ Proper spacing and padding
- ✅ Professional appearance

---

### **Test 13: Error Handling - QR Code Failure**

#### Steps:
1. Disconnect internet
2. Open payment modal
3. QR code will fail to load

#### Expected Result:
- ✅ Shows loading spinner initially
- ✅ Error state visible (if API fails)
- ✅ Fallback options still available:
  - "Open UPI App" button works
  - "Copy UPI Link" works
  - Payment details visible
- ✅ User can still complete payment

---

### **Test 14: Multiple Registrations**

#### Steps:
1. Complete one full registration
2. Start a new registration
3. Select **different number of events** (1 instead of 2)

#### Expected Result:
- ✅ New Registration ID generated (unique)
- ✅ Amount recalculates: ₹200 (not ₹300)
- ✅ New QR code generated with ₹200
- ✅ Payment summary shows 1 event
- ✅ All details update correctly

---

### **Test 15: Admin Verification Flow**

#### Steps:
1. Login to admin dashboard
2. Find the test registration
3. Click on it to view details

#### Expected Result:
- ✅ Shows payment details:
  - Total Amount: ₹300
  - Payment UTR: 402418265394
  - Payment Status: awaiting_verification
- ✅ **Approve** button available
- ✅ **Reject** button available
- ✅ Can verify payment and approve

---

## 🎯 Quick Test Checklist

Print this and check off each item:

### Basic Functionality:
- [ ] Amount calculates for 1 event (₹200)
- [ ] Amount calculates for 2 events (₹300)
- [ ] Amount updates when changing events
- [ ] Payment summary shows breakdown
- [ ] "Non-Editable" badges visible

### QR Code:
- [ ] QR code loads in modal
- [ ] QR code is clear (400×400)
- [ ] Scanning QR opens UPI app
- [ ] Amount is ₹300 in UPI app
- [ ] Recipient is Killi Uma Maheswari

### UPI Link:
- [ ] "Open UPI App" button works
- [ ] Opens correct UPI app
- [ ] Details are pre-filled
- [ ] Amount is locked
- [ ] Copy button works
- [ ] Toast shows "Copied!"

### UTR Entry:
- [ ] Modal opens after payment
- [ ] Shows Registration ID
- [ ] Shows amount (₹300)
- [ ] Input accepts UTR
- [ ] Submit disabled when empty
- [ ] Submit enabled with UTR
- [ ] Registration submits to Firebase

### Security:
- [ ] No amount input field
- [ ] Amount cannot be edited
- [ ] UPI details are correct (6303075443@upi)
- [ ] Security badges present
- [ ] ShieldCheck icons visible
- [ ] Unique Registration ID

### Responsive:
- [ ] Works on mobile
- [ ] Works on desktop
- [ ] Buttons are touch-friendly
- [ ] No layout issues
- [ ] Text is readable

### Firebase:
- [ ] Registration saved
- [ ] UTR stored
- [ ] Status is "pending"
- [ ] Payment status is "awaiting_verification"
- [ ] All fields present

---

## 🐛 Known Issues to Watch For

### Issue 1: QR Code Slow Loading
- **Cause:** External API (qrserver.com)
- **Impact:** Minor delay (1-3 seconds)
- **Workaround:** Use "Copy UPI Link" or "Open UPI App"
- **Status:** Expected behavior

### Issue 2: Browser Compatibility
- **Chrome/Edge:** ✅ Full support
- **Firefox:** ✅ Full support
- **Safari:** ✅ Full support
- **Mobile browsers:** ✅ Full support

### Issue 3: UPI App Not Opening
- **Cause:** No UPI app installed or browser restrictions
- **Solution:** Use QR code or copy link
- **Note:** Works on most mobile browsers

---

## 📊 Test Results Template

### Test Session Information:
```
Date: ______________
Tester: ______________
Device: ______________
Browser: ______________
```

### Test Results:
```
✅ = Passed
❌ = Failed
⚠️ = Issue Found

Test 1 - Amount Calculation:       ___
Test 2 - Payment Summary:          ___
Test 3 - QR Code Display:          ___
Test 4 - QR Code Scanning:         ___
Test 5 - Open UPI App:             ___
Test 6 - Copy UPI Link:            ___
Test 7 - UTR Modal:                ___
Test 8 - UTR Validation:           ___
Test 9 - Firebase Data:            ___
Test 10 - Security Features:       ___
Test 11 - Mobile Responsive:       ___
Test 12 - Desktop Responsive:      ___
Test 13 - Error Handling:          ___
Test 14 - Multiple Registrations:  ___
Test 15 - Admin Verification:      ___
```

### Notes:
```
____________________________________________
____________________________________________
____________________________________________
```

---

## 🎉 Expected Final Result

After all tests pass:
- ✅ Users can register smoothly
- ✅ Amount is always correct and locked
- ✅ Payment via UPI is seamless
- ✅ Multiple payment methods work
- ✅ UTR collection is smooth
- ✅ Data saves to Firebase correctly
- ✅ Admin can verify payments
- ✅ No security issues
- ✅ Professional user experience

---

## 🚀 Ready for Production!

Once all tests pass, the system is ready for:
- ✅ Production deployment
- ✅ Real user registrations
- ✅ Actual payments
- ✅ Admin management

---

**Test thoroughly before going live!** 🧪

**Developed by:** DREAM TEAM SERVICES  
**Website:** https://thedreamteamservices.com  
**Date:** October 8, 2025
