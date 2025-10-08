# 💳 Payment System - Quick Reference

## 🎯 Payment Configuration

```typescript
// UPI Details
UPI ID:       6303075443@upi
Payee Name:   Killy Uma Maheswari
Phone:        6303075443

// Fee Structure
Registration Fee:  ₹100 (fixed)
Per Event Fee:     ₹100 per event
Maximum Events:    2
```

---

## 💰 Pricing Examples

| Events Selected | Calculation | Total |
|----------------|-------------|-------|
| 1 Event | ₹100 + (₹100 × 1) | **₹200** |
| 2 Events | ₹100 + (₹100 × 2) | **₹300** |

---

## 📱 How Users Pay

### Method 1: Mobile Direct (Easiest)
1. Click **"Open UPI App & Pay"** button
2. UPI app opens automatically
3. Amount pre-filled: ₹300
4. Complete payment
5. Enter UTR number

### Method 2: QR Code Scan
1. Scan QR code with phone
2. UPI app opens
3. Amount pre-filled: ₹300
4. Complete payment
5. Enter UTR number

### Method 3: Copy Link
1. Click **"Copy UPI Link"**
2. Paste in UPI app
3. Amount pre-filled: ₹300
4. Complete payment
5. Enter UTR number

---

## 🔒 Security Features

✅ **Amount is NON-EDITABLE**
- Calculated automatically
- Locked in UPI link
- No input field
- Shows security badge

✅ **Recipient is FIXED**
- UPI ID: 6303075443@upi
- Name: Killy Uma Maheswari
- Cannot be changed

✅ **Verification Required**
- UTR/Transaction ID mandatory
- Admin must approve
- Complete audit trail

---

## 📝 Where to Find UTR Number

After payment in UPI app:
1. Go to **Transaction History**
2. Find the payment (₹300 to Killy Uma Maheswari)
3. Open transaction details
4. Copy **UTR** or **Transaction ID**
5. Usually 12 digits (e.g., 402418265394)

---

## 🔧 Code Files Modified

```
src/lib/upi.ts              → UPI configuration & QR generation
src/components/registration/
    PaymentStep.tsx         → Payment UI & flow
```

---

## 🧪 Quick Test

```bash
# Start dev server
npm run dev

# Test flow:
1. Go to registration form
2. Select 1 event → Check amount = ₹200
3. Select 2 events → Check amount = ₹300
4. Click "Proceed to Payment"
5. Verify QR code loads
6. Check "Open UPI App" button
7. Verify amount is ₹300
8. Test "Copy UPI Link"
9. Click "I've Completed Payment"
10. Enter test UTR: 402418265394
11. Submit and verify success
```

---

## ⚠️ Important Notes

### For Users:
- Amount automatically calculated
- Cannot edit payment amount
- Must enter UTR after payment
- Admin will verify payment
- Status will be "pending" until approved

### For Admins:
- Check UTR in bank statement
- Verify amount matches (₹200 or ₹300)
- Approve or reject with reason
- WhatsApp notification sent automatically

---

## 🆘 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| QR not loading | Use "Copy UPI Link" instead |
| UPI app not opening | Ensure UPI app installed |
| Wrong amount shown | Report as bug (should be locked) |
| Can't find UTR | Check UPI app → Transaction History |
| Payment failed | Try again or contact admin |

---

## 📞 Support

**For technical issues:**  
Contact: DREAM TEAM SERVICES  
Website: https://thedreamteamservices.com

**For payment queries:**  
Contact admin at: 6303075443

---

## ✅ Features Checklist

- [x] Dynamic amount calculation
- [x] Non-editable amount
- [x] Correct UPI details (6303075443@upi)
- [x] High-quality QR code (400×400)
- [x] Mobile direct payment button
- [x] Copy UPI link function
- [x] UTR entry with instructions
- [x] Security badges & indicators
- [x] Responsive design
- [x] Error handling
- [x] Loading states
- [x] Toast notifications
- [x] Payment summary breakdown
- [x] Multiple payment methods
- [x] Firebase integration

---

**Build Status:** ✅ Successful (945.49 kB)  
**Last Updated:** October 8, 2025  
**Version:** 2.0 (Enhanced Payment System)
