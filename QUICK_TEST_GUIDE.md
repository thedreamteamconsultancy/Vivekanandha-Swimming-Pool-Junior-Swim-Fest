# 🧪 Quick Testing Guide - All Improvements

## 🚀 Start Testing

```bash
npm run dev
```

Open: `http://localhost:5173`

---

## ✅ Test 1: Homepage Responsiveness

### Mobile Test (< 640px):
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select "iPhone 12" or similar
4. **Check:**
   - [ ] Age group tabs show **2 columns** (U-6, U-8 | U-10, U-12 | U-14)
   - [ ] Hero heading is readable (not too large)
   - [ ] "Register Now" and "View Events" buttons stack vertically
   - [ ] Decorative icons are smaller
   - [ ] Date/location info stacks vertically
   - [ ] No horizontal scrolling

### Tablet Test (640px - 1024px):
1. Select "iPad" or set width to 768px
2. **Check:**
   - [ ] Age group tabs show **3 columns** (U-6, U-8, U-10 | U-12, U-14)
   - [ ] Hero heading scales nicely
   - [ ] Buttons show side-by-side
   - [ ] Good spacing throughout

### Desktop Test (> 1024px):
1. Set width to 1920px or full screen
2. **Check:**
   - [ ] Age group tabs show **5 columns** (all in one row)
   - [ ] Hero heading large and bold
   - [ ] Content centered and not stretched
   - [ ] Professional appearance

---

## ✅ Test 2: Gender Field in Registration

### Step-by-Step:
1. Click **"Register Now"** from homepage
2. Fill in:
   - Student Name: Test Student
   - Father's Name: Test Father
   - Address: Test Address
   - Phone: 9876543210
   - ⚠️ **SKIP Gender** (leave blank)
   - Age Group: U-10
3. Click **"Next"**

**Expected Result:**
- [ ] ❌ Error appears: "Please select gender"
- [ ] Border turns red on gender field
- [ ] Cannot proceed

4. Now select **Gender: Male**
5. Click **"Next"** again

**Expected Result:**
- [ ] ✅ Error clears
- [ ] Proceeds to Event Selection step

### Verify Options:
1. Click gender dropdown
2. **Check options:**
   - [ ] Male
   - [ ] Female
   - [ ] Other

### Verify Storage:
1. Complete full registration
2. Go to Admin Dashboard
3. View registration details
4. **Check:**
   - [ ] Gender field is saved
   - [ ] Shows correct value (Male/Female/Other)

---

## ✅ Test 3: Toast Notification for Max Events

### Step-by-Step:
1. In registration form, go to **Event Selection** step
2. You should see age group U-10 events

**Initial State:**
- [ ] Info box shows: "Selected: 0 / 2 events"
- [ ] AlertCircle icon visible
- [ ] Text shows: "Maximum 2 events per participant • Each event costs ₹100"

3. **Select 1st event** (e.g., "Free Style - 40 mts")

**Expected:**
- [ ] Checkbox checked
- [ ] Card highlighted with primary color ring
- [ ] Info box updates: "Selected: 1 / 2 events"

4. **Select 2nd event** (e.g., "Breast Stroke - 40 mts")

**Expected:**
- [ ] Checkbox checked
- [ ] Card highlighted
- [ ] Info box updates: "Selected: 2 / 2 events"

5. **Try to select 3rd event** (e.g., "Back Stroke - 40 mts")

**Expected Toast:**
- [ ] 🍞 Toast appears at top/bottom
- [ ] ❌ Red/error styling
- [ ] **Title:** "Maximum 2 events allowed"
- [ ] **Description:** "You can only select up to 2 events per registration. Please deselect an event first."
- [ ] Event is NOT selected (checkbox stays unchecked)
- [ ] Toast disappears after 4 seconds

6. **Deselect 1st event**

**Expected:**
- [ ] Checkbox unchecked
- [ ] Card unhighlighted
- [ ] Info box: "Selected: 1 / 2 events"

7. **Now select 3rd event again**

**Expected:**
- [ ] ✅ Event selected successfully
- [ ] No toast error
- [ ] Info box: "Selected: 2 / 2 events"

---

## ✅ Test 4: Amount Display in Admin Dashboard

### Login to Admin:
```
Email: admin@gmail.com
Password: admin@9692
```

### Test Stats Section:

**Desktop View:**
- [ ] **6 stat cards** visible in one row:
  1. Total Registrations
  2. Pending (yellow)
  3. Approved (green)
  4. Rejected (red)
  5. Attended (blue)
  6. **Total Revenue** (gradient, highlighted) ✨

**Check Total Revenue Card:**
- [ ] Shows large number (e.g., ₹12,500)
- [ ] DollarSign icon present
- [ ] Gradient background (primary color)
- [ ] Label: "Approved + Attended"
- [ ] Number formatted with commas

**Mobile View (< 640px):**
- [ ] Stats show **2 columns**
- [ ] Revenue card still visible
- [ ] All cards stack nicely

**Tablet View (640px - 1024px):**
- [ ] Stats show **3 columns**
- [ ] Layout balanced

### Test Registration List:

**Find a registration card:**

**Check Amount Display:**
- [ ] **Amount card** visible on right side
- [ ] Background: light primary color
- [ ] Border: primary color
- [ ] Label: "Total Amount" (small, gray)
- [ ] **Large number:** ₹300 (2xl, bold, primary)
- [ ] DollarSign icon (primary color)
- [ ] **Breakdown shown:** ₹100 + ₹200 (small, gray)

**Mobile View:**
- [ ] Amount card stacks above buttons
- [ ] Still prominent and readable

**Multiple Registrations:**
- [ ] All show amounts consistently
- [ ] Easy to scan down the list
- [ ] Amounts stand out

### Test Tabs Responsiveness:

**Mobile (< 640px):**
- [ ] Tabs show **2 columns** (3 rows)
  - Row 1: All, Pending
  - Row 2: Approved, Rejected
  - Row 3: Attended (spans 2 cols)

**Tablet (640px - 1024px):**
- [ ] Tabs show **3 columns** (2 rows)
  - Row 1: All, Pending, Approved
  - Row 2: Rejected, Attended

**Desktop (> 1024px):**
- [ ] Tabs show **5 columns** (1 row)
- [ ] All tabs visible in one line

---

## 🐛 Common Issues to Check

### Issue: Gender field not showing
**Solution:** Clear browser cache, refresh page

### Issue: Toast not appearing
**Solution:** Check browser console for errors, ensure Sonner is loaded

### Issue: Amount not calculating
**Solution:** Check Firebase data has registrationFee and eventsFee fields

### Issue: Layout breaking on mobile
**Solution:** Ensure viewport meta tag present, test in real device

---

## 📊 Test Results Template

```
Date: ______________
Tester: ______________
Browser: ______________

Test 1 - Homepage Mobile:        ___
Test 1 - Homepage Tablet:        ___
Test 1 - Homepage Desktop:       ___

Test 2 - Gender Required:        ___
Test 2 - Gender Options:         ___
Test 2 - Gender Storage:         ___

Test 3 - Event Info Box:         ___
Test 3 - Toast Appears:          ___
Test 3 - Toast Message:          ___
Test 3 - Event Limits Work:      ___

Test 4 - Stats Layout:           ___
Test 4 - Revenue Card:           ___
Test 4 - Amount Prominent:       ___
Test 4 - Breakdown Shown:        ___
Test 4 - Tabs Responsive:        ___

Overall: PASS / FAIL
Notes: ________________________
```

---

## ✅ Expected Results Summary

After all tests:
- ✅ **Homepage:** Responsive on all devices
- ✅ **Gender:** Required field with 3 options
- ✅ **Toast:** Shows when max events exceeded
- ✅ **Amounts:** Prominent with breakdown
- ✅ **Revenue:** Tracked in stats
- ✅ **Responsive:** Works on mobile/tablet/desktop

---

## 🎯 Ready for Production!

If all tests pass:
- ✅ Deploy to production
- ✅ Monitor user feedback
- ✅ Track analytics

---

**Happy Testing!** 🧪

**DREAM TEAM SERVICES**  
https://thedreamteamservices.com
