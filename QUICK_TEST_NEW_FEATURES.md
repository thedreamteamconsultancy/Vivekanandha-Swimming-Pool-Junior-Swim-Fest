# 🧪 Quick Testing Guide - New Features

## 5-Minute Verification Test

---

## 🎯 Test 1: Event Structure (2 min)

### Steps:
1. Open the website
2. Click "Register Now"
3. Fill participant details (Step 1)
4. Select **Age Group: U-8**

### Expected Results:
```
✅ Should see these events:
- Kickboard Swimming - 40 mts
- Freestyle - 20 mts
- Freestyle - 40 mts
- Freestyle - 60 mts
- Backstroke - 20 mts
```

### Try Different Age Groups:
- **U-6:** Only 2 events (Kickboard, Hand Floaters)
- **U-10:** Multiple styles with 40m and 80m
- **U-12:** 4 styles with distances up to 160m
- **U-14:** Only 80m and 120m for 3 styles

---

## 🎯 Test 2: Event Date & Address (30 sec)

### Steps:
1. Open homepage
2. Look at Hero section

### Expected Results:
```
✅ Date: "12th October 2025" (in bold)
✅ Address: "Swami Vivekananda Swimming Pool, Kulai Cheruvu Park, Kakinada"
```

---

## 🎯 Test 3: Payment Screenshot Upload (2 min)

### Steps:
1. Complete registration Steps 1-3
2. Click "Proceed to Payment"
3. **Payment Modal appears** → Click "I've Completed Payment"
4. **UTR Modal appears**

### Check Modal Has:
```
✅ UTR Input field
✅ Payment Screenshot section
✅ "Upload Screenshot" button
✅ Helper text about screenshot
```

### Upload Test:
1. Enter UTR: `123456789012`
2. Try to submit WITHOUT screenshot
   - **Expected:** Error toast "Please upload payment screenshot"
3. Click "Upload Screenshot"
4. Select any image (JPG/PNG)
5. Wait for upload
   - **Expected:** ✅ "Screenshot uploaded successfully"
6. Verify preview shows
7. Click "Submit Registration"
   - **Expected:** Success! Redirect to confirmation

---

## 🎯 Test 4: Admin View Screenshot (1 min)

### Steps:
1. Login to admin panel (`/admin/login`)
2. Open any registration with screenshot
3. Scroll to "Payment Information" card

### Expected Results:
```
┌──────────────────────────────┐
│ Payment Information          │
├──────────────────────────────┤
│ Payment Status: ✓            │
│ UTR: 123456789012           │
│                              │
│ Payment Screenshot:          │
│ [Thumbnail Image]            │ ← Should see this
│ Click to view full size      │
└──────────────────────────────┘
```

### Interaction Test:
1. Click screenshot thumbnail
   - **Expected:** Full-screen modal opens
2. Verify image is clear
3. Click "Open in New Tab"
   - **Expected:** Opens in new browser tab
4. Close modal

---

## 📱 Mobile Testing (1 min)

### Open DevTools:
- Press `F12`
- Toggle device mode (`Ctrl+Shift+M`)
- Select "iPhone SE" or "iPhone 12"

### Check:
- [ ] Events display properly in dropdown
- [ ] Date and address are readable
- [ ] Screenshot upload button is touchable
- [ ] Image preview looks good
- [ ] Admin screenshot thumbnail is visible

---

## 🐛 Error Testing

### Test Invalid Files:
1. Try uploading PDF → Should error
2. Try uploading video → Should error
3. Try uploading huge file (>5MB) → Should error

### Test Edge Cases:
1. Cancel UTR modal after uploading → Screenshot should reset
2. Replace screenshot → New one should save
3. Submit without screenshot → Should prevent submission

---

## ✅ Quick Checklist

**Homepage:**
- [ ] Date shows "12th October 2025"
- [ ] Full venue address visible
- [ ] Responsive on mobile

**Events:**
- [ ] U-6: 2 events
- [ ] U-8: 5 events (Kickboard + Freestyle 3 distances + Backstroke)
- [ ] U-10: 10 events (4 styles × multiple distances)
- [ ] U-12: 14 events
- [ ] U-14: 6 events

**Payment Screenshot:**
- [ ] Upload button visible
- [ ] File validation works
- [ ] Image preview shows
- [ ] Submission requires screenshot
- [ ] Upload progress indicator

**Admin Panel:**
- [ ] Screenshot thumbnail displays
- [ ] Click opens full-screen view
- [ ] "Open in New Tab" works
- [ ] Modal closes properly

---

## 🚨 Common Issues & Solutions

### Issue: "Events not showing"
**Solution:** Hard refresh (Ctrl+Shift+R)

### Issue: "Can't upload screenshot"
**Solution:** 
- Check file size < 5MB
- Use JPG or PNG format only
- Check internet connection

### Issue: "Screenshot not showing in admin"
**Solution:**
- Check if registration has `paymentScreenshotUrl` in Firestore
- Verify Cloudinary URL is accessible
- Check browser console for errors

---

## 🎉 Success Criteria

### All Pass If:
✅ All age groups show correct events
✅ Date and address display properly
✅ Screenshot upload works smoothly
✅ Admin can view uploaded screenshot
✅ No console errors
✅ Mobile responsive

---

## 📊 Test Results Template

```
Date Tested: ___________
Tester: ___________

Test 1: Event Structure          [ PASS / FAIL ]
Test 2: Event Info               [ PASS / FAIL ]
Test 3: Screenshot Upload        [ PASS / FAIL ]
Test 4: Admin View               [ PASS / FAIL ]
Test 5: Mobile Responsive        [ PASS / FAIL ]

Issues Found:
- 
- 
- 

Notes:



```

---

**Testing Time: 5-7 minutes**
**Status: Ready to test!** ✅
