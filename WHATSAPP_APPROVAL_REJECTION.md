# WhatsApp Integration & Approval/Rejection Workflow

## 🎯 Overview

The Swim Fest Registration System now includes a complete **Approval/Rejection workflow** with **automatic WhatsApp notifications**. When an admin reviews a registration, they can:

- ✅ **Approve** → Auto-sends WhatsApp approval message
- ❌ **Reject** → Admin enters reason → Auto-sends WhatsApp rejection message with reason

---

## 📋 Features Implemented

### 1. Extended Status System

**Updated Status Options:**
- `pending` - Default status when registration is submitted
- `approved` - Admin approved the registration
- `rejected` - **NEW!** Admin rejected the registration
- `attended` - Participant attended the event

### 2. Admin Dashboard Enhancements

**Stats Cards (5 cards total):**
```
┌─────────────┬─────────────┬─────────────┬─────────────┬─────────────┐
│   Total     │   Pending   │  Approved   │  Rejected   │  Attended   │
│    (All)    │  (Yellow)   │   (Green)   │    (Red)    │   (Blue)    │
└─────────────┴─────────────┴─────────────┴─────────────┴─────────────┘
```

**Filter Tabs:**
- All
- Pending
- Approved
- **Rejected (NEW!)**
- Attended

**Status Badges:**
- Grey = Default
- Yellow = Pending
- Green = Approved
- **Red = Rejected (NEW!)**
- Blue = Attended

### 3. Registration Detail Page

**For Pending Registrations:**
```
┌─────────────────────────────────────────────────────┐
│  ⚠️ This registration is pending approval.          │
│                                                     │
│  [✅ Approve Registration]  [❌ Reject Registration] │
└─────────────────────────────────────────────────────┘
```

**Approve Flow:**
1. Click "Approve Registration"
2. Verify payment details (UTR, amount, etc.)
3. Click "Confirm Approval"
4. System:
   - Generates Invitation ID
   - Updates status to "approved"
   - Sends WhatsApp approval message
   - Shows success notification

**Reject Flow:**
1. Click "Reject Registration"
2. Dialog opens with reason field (required)
3. Enter rejection reason
4. Click "Confirm Rejection"
5. System:
   - Updates status to "rejected"
   - Stores rejection reason
   - Sends WhatsApp rejection message with reason
   - Shows success notification

### 4. WhatsApp Notification System

**Automatic Message Sending:**
- Messages sent via WhatsApp Cloud API
- No manual action required
- Instant delivery on status change
- Tracks message delivery status

**Phone Number Formatting:**
- Automatically adds +91 for Indian numbers
- Handles various input formats
- International format support

**Message Templates:**

**Approval Message:**
```
🏊‍♂️ Vivekanandha Swimming Pool Junior Swim Fest

Hello [Student Name],

Your registration (ID: [RegID]) has been approved.

See you at the event! 🎉

Thank you for registering!
```

**Rejection Message:**
```
🏊‍♂️ Vivekanandha Swimming Pool Junior Swim Fest

Hello [Student Name],

Unfortunately, your registration (ID: [RegID]) has been rejected.

Reason: [Custom Reason entered by admin]

You may contact the management for further clarification.

Thank you for your understanding.
```

### 5. Rejection Reason Field

**Behavior:**
- Hidden by default
- Only appears in Reject dialog
- Required field (cannot submit without reason)
- Textarea for detailed explanation
- Stored in database
- Included in WhatsApp message
- Displayed in registration detail page
- Shown in timeline

### 6. Audit Trail

**Tracked Information:**
- Admin email who changed status
- Timestamp of status change
- Rejection reason (if rejected)
- WhatsApp message delivery status (`sent`, `failed`, `pending`)
- Message sent timestamp

**Timeline Display:**
```
Registration Created
└─ [Date/Time]

Approved (or Rejected)
└─ [Date/Time] by [Admin Email]
   Reason: [If rejected, reason shown here]
   WhatsApp: sent

Attended (if approved previously)
└─ [Date/Time] by [Admin Email]
```

---

## 🔧 Technical Implementation

### Updated Files

1. **src/types/index.ts**
   - Added `'rejected'` to status type
   - Added `rejectedAt`, `rejectedBy`, `rejectionReason` fields
   - Added `whatsappMessageStatus`, `whatsappMessageSentAt` fields

2. **src/lib/whatsapp.ts** (NEW FILE)
   - WhatsApp Cloud API integration
   - Phone number formatting utility
   - `sendApprovalMessage()` function
   - `sendRejectionMessage()` function
   - Development mode fallback (logs to console)

3. **src/pages/admin/RegistrationDetail.tsx**
   - Added reject button and dialog
   - Added rejection reason textarea
   - Updated handleApprove() to send WhatsApp
   - Added handleReject() function
   - Updated status colors and icons
   - Added rejected status alert
   - Added rejection timeline entry
   - Added WhatsApp delivery status display

4. **src/pages/admin/Dashboard.tsx**
   - Added rejected filter option
   - Added rejected stats card
   - Updated status badge colors
   - Added rejected count to tabs
   - Changed grid to 5 columns for stats

5. **.env.example** (NEW FILE)
   - Template for WhatsApp API credentials
   - Environment variable documentation

### Database Schema Changes

**Registration Document (Firebase Firestore):**
```typescript
{
  // Existing fields...
  status: 'pending' | 'approved' | 'attended' | 'rejected',
  
  // Rejection fields (NEW)
  rejectedAt?: Timestamp,
  rejectedBy?: string,
  rejectionReason?: string,
  
  // WhatsApp tracking (NEW)
  whatsappMessageStatus?: 'sent' | 'failed' | 'pending',
  whatsappMessageSentAt?: Timestamp,
}
```

---

## 📱 WhatsApp Cloud API Setup

### Prerequisites

1. **Meta Business Account**
   - Create at: https://business.facebook.com/

2. **WhatsApp Business App**
   - Set up at: https://developers.facebook.com/apps/

### Step-by-Step Setup

#### 1. Create Facebook App

1. Go to https://developers.facebook.com/apps/
2. Click "Create App"
3. Select "Business" type
4. Fill in app details
5. Click "Create App"

#### 2. Add WhatsApp Product

1. In your app dashboard, find "WhatsApp"
2. Click "Set Up"
3. Select or create Business Portfolio

#### 3. Get API Credentials

1. Go to WhatsApp > API Setup
2. Copy **Phone Number ID**
3. Generate **Access Token** (temporary for testing)
4. For production, create **Permanent Token**:
   - Go to Settings > System Users
   - Create system user
   - Generate token with `whatsapp_business_messaging` permission

#### 4. Add Test Phone Number

1. In WhatsApp > API Setup
2. Add your phone number for testing
3. Verify with OTP

#### 5. Configure Environment Variables

Create `.env` file in project root:

```env
# WhatsApp Cloud API Configuration
VITE_WHATSAPP_API_URL=https://graph.facebook.com/v18.0
VITE_WHATSAPP_PHONE_ID=your_phone_number_id_here
VITE_WHATSAPP_ACCESS_TOKEN=your_access_token_here
```

**Example:**
```env
VITE_WHATSAPP_API_URL=https://graph.facebook.com/v18.0
VITE_WHATSAPP_PHONE_ID=123456789012345
VITE_WHATSAPP_ACCESS_TOKEN=EAABsbCS1iHgB...
```

#### 6. Test Configuration

1. Start development server: `npm run dev`
2. Login as admin
3. Try approving a test registration
4. Check console for WhatsApp API response
5. Verify message received on test phone

#### 7. Production Deployment

**Important Steps:**
1. Create permanent access token (doesn't expire)
2. Add production phone numbers to allowed list
3. Submit app for review (required for public use)
4. Add business verification
5. Set up webhook for delivery receipts (optional)

### Alternative: Development Mode

**Without API Setup:**
- System automatically detects missing credentials
- Messages logged to browser console
- Development continues without actual sending
- Perfect for testing UI/UX

**Console Output Example:**
```
📱 WhatsApp APPROVAL Message
To: +919876543210
Message:
🏊‍♂️ Vivekanandha Swimming Pool Junior Swim Fest
Hello John Doe,
Your registration (ID: SWIM20250108001) has been approved.
See you at the event! 🎉
```

---

## 🎨 UI/UX Details

### Approval Dialog

```
┌─────────────────────────────────────────────────┐
│ ✅ Approve Registration                         │
│ Verify payment details and approve              │
├─────────────────────────────────────────────────┤
│                                                 │
│  ⓘ Please verify the payment details before     │
│     approving. A WhatsApp message will be sent. │
│                                                 │
│  Registration ID: SWIM20250108001               │
│  Student Name: John Doe                         │
│  Phone Number: 9876543210                       │
│  Amount Paid: ₹500                              │
│  UTR Number: 402418265394                       │
│                                                 │
│  📱 A WhatsApp message will be sent to          │
│     +919876543210                               │
│                                                 │
│  [Cancel]              [✅ Confirm Approval]    │
└─────────────────────────────────────────────────┘
```

### Rejection Dialog

```
┌─────────────────────────────────────────────────┐
│ ❌ Reject Registration                          │
│ Provide a reason for rejecting                  │
├─────────────────────────────────────────────────┤
│                                                 │
│  ⚠️ Once rejected, a WhatsApp message with      │
│     the reason will be sent to the participant. │
│                                                 │
│  Registration ID: SWIM20250108001               │
│  Student Name: John Doe                         │
│  Phone Number: 9876543210                       │
│                                                 │
│  Rejection Reason *                             │
│  ┌───────────────────────────────────────────┐ │
│  │ Enter reason (e.g., Invalid payment, etc.)│ │
│  │                                           │ │
│  │                                           │ │
│  └───────────────────────────────────────────┘ │
│  This reason will be sent via WhatsApp         │
│                                                 │
│  📱 A WhatsApp message will be sent to          │
│     +919876543210                               │
│                                                 │
│  [Cancel]              [❌ Confirm Rejection]   │
└─────────────────────────────────────────────────┘
```

### Rejected Status Alert

```
┌─────────────────────────────────────────────────┐
│ ❌ This registration has been rejected.         │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │ Rejection Reason:                       │   │
│  │ Invalid payment details provided        │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  Rejected on: 08/10/2025, 10:30 AM              │
│  by: admin@gmail.com                            │
│  WhatsApp notification: sent                    │
└─────────────────────────────────────────────────┘
```

---

## 🔐 Security Considerations

### API Token Security

**❌ Don't:**
- Commit `.env` file to Git
- Share access tokens publicly
- Use test tokens in production
- Store tokens in frontend code

**✅ Do:**
- Use environment variables
- Create permanent tokens for production
- Rotate tokens periodically
- Set token permissions carefully
- Add `.env` to `.gitignore`

### Firebase Security Rules

Update Firestore rules to allow status updates:

```javascript
match /registrations/{registration} {
  allow create: if true;
  allow read, update, delete: if request.auth != null;
  
  // Ensure only admins can reject
  allow update: if request.auth != null 
    && request.resource.data.status in ['approved', 'rejected', 'attended'];
}
```

---

## 🧪 Testing Guide

### Test Scenarios

#### 1. Test Approval Flow
```
✓ Login as admin
✓ Go to Dashboard
✓ Find pending registration
✓ Click "View Details"
✓ Click "Approve Registration"
✓ Verify payment details shown
✓ Click "Confirm Approval"
✓ Check WhatsApp message received
✓ Verify status changed to "approved"
✓ Verify invitation ID generated
✓ Check timeline updated
```

#### 2. Test Rejection Flow
```
✓ Login as admin
✓ Find pending registration
✓ Click "View Details"
✓ Click "Reject Registration"
✓ Try submitting without reason (should fail)
✓ Enter rejection reason
✓ Click "Confirm Rejection"
✓ Check WhatsApp message received with reason
✓ Verify status changed to "rejected"
✓ Check reason displayed in detail page
✓ Check timeline updated
```

#### 3. Test Dashboard Filters
```
✓ Check "All" tab shows all registrations
✓ Check "Pending" tab shows only pending
✓ Check "Approved" tab shows only approved
✓ Check "Rejected" tab shows only rejected
✓ Check "Attended" tab shows only attended
✓ Verify counts match in stats cards
```

#### 4. Test WhatsApp Integration
```
✓ Approve registration → Check message received
✓ Reject registration → Check message with reason received
✓ Verify phone number formatting (+91 prefix)
✓ Test with different phone formats
✓ Check delivery status in database
✓ Test error handling (network issues)
```

#### 5. Test Without WhatsApp Credentials
```
✓ Remove WhatsApp env variables
✓ Try approval → Check console logs
✓ Try rejection → Check console logs
✓ Verify status still updates correctly
✓ Verify UI shows warning if send fails
```

---

## 📊 Status Flow Diagram

```
Registration Submitted
        │
        ▼
    [PENDING] ◄─────┐
        │           │
        ├──────────►│── Admin Reviews
        │           │
        ▼           │
   ┌────────┐  ┌────────┐
   │APPROVED│  │REJECTED│
   └────┬───┘  └────────┘
        │
        ▼
   [ATTENDED]
```

**Transitions:**
- `pending` → `approved` (with WhatsApp notification)
- `pending` → `rejected` (with WhatsApp notification + reason)
- `approved` → `attended` (manual mark)
- `rejected` → Can be manually changed back to `pending` if needed

---

## 🚀 Deployment Checklist

### Before Deployment

- [ ] Set up WhatsApp Business Account
- [ ] Create Facebook App
- [ ] Add WhatsApp product
- [ ] Get Phone Number ID
- [ ] Generate permanent access token
- [ ] Add all environment variables
- [ ] Test on staging environment
- [ ] Submit Facebook app for review (if needed)
- [ ] Add business verification
- [ ] Test with real phone numbers

### Production Environment Variables

```env
# Required for production
VITE_WHATSAPP_API_URL=https://graph.facebook.com/v18.0
VITE_WHATSAPP_PHONE_ID=production_phone_id
VITE_WHATSAPP_ACCESS_TOKEN=permanent_access_token
```

### Firebase Rules Update

Deploy updated security rules to allow rejection status.

### Monitoring

- Monitor WhatsApp API quota usage
- Check message delivery rates
- Track failed sends
- Monitor rejection reasons (for patterns)

---

## 💡 Tips & Best Practices

### Admin Workflow

1. **Review Payment First**
   - Check UTR number
   - Verify amount matches
   - Look at uploaded documents

2. **Clear Rejection Reasons**
   - Be specific
   - Be professional
   - Provide actionable feedback
   - Example: "Payment UTR not found in our records"

3. **Quick Actions**
   - Use keyboard shortcuts
   - Filter by status efficiently
   - Use search for specific registrations

### Phone Number Handling

- System auto-formats numbers
- Supports: 9876543210, 09876543210, +919876543210
- All converted to: +919876543210

### WhatsApp Message Best Practices

- Keep messages professional
- Include registration ID
- Provide contact info for queries
- Use emojis sparingly
- Keep under 1000 characters

---

## 🐛 Troubleshooting

### WhatsApp Messages Not Sending

**Check:**
1. Environment variables set correctly
2. Access token not expired
3. Phone number verified in WhatsApp Business
4. API quota not exhausted
5. Network connectivity
6. Console for error messages

**Common Errors:**
```
"Invalid access token" → Regenerate token
"Phone number not registered" → Add to test numbers
"Message quota exceeded" → Wait or upgrade plan
```

### Status Not Updating

**Check:**
1. Firebase rules allow updates
2. Admin authenticated properly
3. Document ID exists
4. Network connection
5. Browser console for errors

### Rejection Reason Not Required

**Fix:**
- Check button disabled state
- Verify validation in handleReject()
- Check textarea value binding

---

## 📈 Future Enhancements

### Possible Additions

1. **Bulk Actions**
   - Approve multiple at once
   - Bulk rejection with same reason

2. **Email Notifications**
   - Send email along with WhatsApp
   - Email templates

3. **SMS Fallback**
   - Send SMS if WhatsApp fails
   - Multi-channel notifications

4. **Rejection Templates**
   - Pre-defined rejection reasons
   - Quick select dropdown

5. **Re-approval**
   - Allow rejected applications to be reconsidered
   - Update rejection status

6. **Advanced Analytics**
   - Rejection reasons analysis
   - Approval rate tracking
   - Response time metrics

---

## 📞 Support

For WhatsApp API issues:
- Meta Developer Support: https://developers.facebook.com/support/
- WhatsApp Business API Docs: https://developers.facebook.com/docs/whatsapp/

For application issues:
- **DREAM TEAM SERVICES**
- Website: https://thedreamteamservices.com

---

**Developed by DREAM TEAM SERVICES**  
https://thedreamteamservices.com

*Last Updated: October 8, 2025*
