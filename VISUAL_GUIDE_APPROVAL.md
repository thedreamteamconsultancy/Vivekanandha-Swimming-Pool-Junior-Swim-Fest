# 🎨 Visual Guide: Approval/Rejection UI

## Dashboard Overview

### Stats Cards (Desktop View)
```
┌────────────────────────────────────────────────────────────────────────────┐
│                           Admin Dashboard                                  │
├────────────────────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Total   │  │ Pending  │  │ Approved │  │ Rejected │  │ Attended │   │
│  │   👥     │  │    ⏰    │  │    ✅    │  │    ❌    │  │    🎫    │   │
│  │   125    │  │    45    │  │    60    │  │    15    │  │    5     │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└────────────────────────────────────────────────────────────────────────────┘
```

### Filter Tabs
```
┌────────────────────────────────────────────────────────────────────────────┐
│  Registrations                                                             │
├────────────────────────────────────────────────────────────────────────────┤
│  [ All (125) ] [ Pending (45) ] [ Approved (60) ] [ Rejected (15) ] ...   │
│                                                                            │
│  🔍 Search: [________________________]  [📥 Export CSV]                   │
└────────────────────────────────────────────────────────────────────────────┘
```

### Registration Cards

#### Pending Registration:
```
┌────────────────────────────────────────────────────────────────────────────┐
│  📋 SWIM20250108001                                    [🗑️] [👁️ View]     │
│  ─────────────────────────────────────────────────────────────────────────│
│  Student: John Doe                          Age: 8-10 Years               │
│  Phone: 9876543210                          Status: [ PENDING ]           │
│  Events: 50m Freestyle, 100m Backstroke     Amount: ₹500                  │
└────────────────────────────────────────────────────────────────────────────┘
                                                          └─ Yellow Badge
```

#### Rejected Registration:
```
┌────────────────────────────────────────────────────────────────────────────┐
│  📋 SWIM20250108002                                    [🗑️] [👁️ View]     │
│  ─────────────────────────────────────────────────────────────────────────│
│  Student: Jane Smith                        Age: 6-8 Years                │
│  Phone: 9876543211                          Status: [ REJECTED ]          │
│  Events: 50m Butterfly                      Amount: ₹300                  │
└────────────────────────────────────────────────────────────────────────────┘
                                                          └─ Red Badge
```

#### Approved Registration:
```
┌────────────────────────────────────────────────────────────────────────────┐
│  📋 SWIM20250108003                                    [🗑️] [👁️ View]     │
│  ─────────────────────────────────────────────────────────────────────────│
│  Student: Mike Johnson                      Age: 10-12 Years              │
│  Phone: 9876543212                          Status: [ APPROVED ]          │
│  Events: 100m Freestyle                     Amount: ₹250                  │
│  Invitation ID: INV20250108003                                            │
└────────────────────────────────────────────────────────────────────────────┘
                                                          └─ Green Badge
```

---

## Registration Detail Page

### Pending Status - Action Buttons
```
┌────────────────────────────────────────────────────────────────────────────┐
│  ← Back to Dashboard                                                       │
│                                                                            │
│  Registration Details                                                      │
└────────────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────────────────┐
│  ⭕ [ PENDING ]                     John Doe                    [🗑️]       │
│     Reg ID: SWIM20250108001                                               │
└────────────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────────────────┐
│  ⚠️ This registration is pending approval.                                 │
│     Please verify the payment and take action.                             │
│                                                                            │
│     [✅ Approve Registration]  [❌ Reject Registration]                    │
└────────────────────────────────────────────────────────────────────────────┘
       └─ Green Button             └─ Red Button

┌──────────────────────────────┐  ┌──────────────────────────────┐
│  Participant Information     │  │  Contact Information         │
│  ─────────────────────────── │  │  ─────────────────────────── │
│  Student Name: John Doe      │  │  Phone: 9876543210           │
│  Father's Name: Robert Doe   │  │  Email: john@example.com     │
│  Age Group: 8-10 Years       │  │  Address: 123 Main St        │
└──────────────────────────────┘  └──────────────────────────────┘
```

### Approval Dialog
```
                    ┌────────────────────────────────────────┐
                    │  ✅ Approve Registration               │
                    │  Verify payment details and approve    │
                    ├────────────────────────────────────────┤
                    │                                        │
                    │  ℹ️ Please verify the payment details  │
                    │     before approving. A WhatsApp       │
                    │     message will be sent.              │
                    │                                        │
                    │  Registration ID                       │
                    │  [ SWIM20250108001        ] (disabled) │
                    │                                        │
                    │  Student Name                          │
                    │  [ John Doe               ] (disabled) │
                    │                                        │
                    │  Phone Number                          │
                    │  [ 9876543210             ] (disabled) │
                    │                                        │
                    │  Amount Paid                           │
                    │  [ ₹500                   ] (disabled) │
                    │                                        │
                    │  UTR Number                            │
                    │  [ 402418265394           ] (disabled) │
                    │                                        │
                    │  📱 A WhatsApp message will be         │
                    │     automatically sent to:             │
                    │     +919876543210                      │
                    │                                        │
                    │  [ Cancel ]    [✅ Confirm Approval]   │
                    └────────────────────────────────────────┘
```

### Rejection Dialog
```
                    ┌────────────────────────────────────────┐
                    │  ❌ Reject Registration                │
                    │  Provide a reason for rejecting        │
                    ├────────────────────────────────────────┤
                    │                                        │
                    │  ⚠️ Once rejected, a WhatsApp message  │
                    │     with the reason will be sent to    │
                    │     the participant.                   │
                    │                                        │
                    │  Registration ID                       │
                    │  [ SWIM20250108001        ] (disabled) │
                    │                                        │
                    │  Student Name                          │
                    │  [ John Doe               ] (disabled) │
                    │                                        │
                    │  Phone Number                          │
                    │  [ 9876543210             ] (disabled) │
                    │                                        │
                    │  Rejection Reason *                    │
                    │  ┌──────────────────────────────────┐  │
                    │  │ Enter reason...                  │  │
                    │  │ (e.g., Invalid payment details,  │  │
                    │  │  Incorrect age group, etc.)      │  │
                    │  │                                  │  │
                    │  └──────────────────────────────────┘  │
                    │  This reason will be sent via WhatsApp │
                    │                                        │
                    │  📱 A WhatsApp message will be         │
                    │     automatically sent to:             │
                    │     +919876543210                      │
                    │                                        │
                    │  [ Cancel ]    [❌ Confirm Rejection]  │
                    │                    └─ Disabled until   │
                    │                       reason entered   │
                    └────────────────────────────────────────┘
```

### Rejected Status Display
```
┌────────────────────────────────────────────────────────────────────────────┐
│  🚫 [ REJECTED ]                   John Doe                    [🗑️]        │
│     Reg ID: SWIM20250108001                                               │
└────────────────────────────────────────────────────────────────────────────┘
        └─ Red Badge

┌────────────────────────────────────────────────────────────────────────────┐
│  ❌ This registration has been rejected.                                   │
│                                                                            │
│  ┌──────────────────────────────────────────────────────────────────────┐ │
│  │  Rejection Reason:                                                   │ │
│  │  Invalid payment details provided. UTR number could not be verified. │ │
│  └──────────────────────────────────────────────────────────────────────┘ │
│                                                                            │
│  Rejected on: 08/10/2025, 10:30 AM                                        │
│  by: admin@gmail.com                                                       │
│  📱 WhatsApp notification: sent                                            │
└────────────────────────────────────────────────────────────────────────────┘
```

### Approved Status Display
```
┌────────────────────────────────────────────────────────────────────────────┐
│  ✅ [ APPROVED ]                   John Doe                    [🗑️]        │
│     Reg ID: SWIM20250108001                                               │
│     Invitation ID: INV20250108001                                         │
└────────────────────────────────────────────────────────────────────────────┘
        └─ Green Badge

┌────────────────────────────────────────────────────────────────────────────┐
│  ✅ Registration approved. Mark as attended when participant arrives.      │
│                                                                            │
│     [👤 Mark as Attended]                                                  │
└────────────────────────────────────────────────────────────────────────────┘
```

---

## Timeline Section

### Complete Timeline Example:
```
┌────────────────────────────────────────────────────────────────────────────┐
│  Timeline                                                                  │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│  🔵  Registration Created                                                  │
│      08/10/2025, 09:00 AM                                                  │
│                                                                            │
│  🔴  Rejected                                                              │
│      08/10/2025, 10:30 AM by admin@gmail.com                              │
│      Reason: Invalid payment details provided                             │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘
```

### Approved Timeline:
```
┌────────────────────────────────────────────────────────────────────────────┐
│  Timeline                                                                  │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│  🔵  Registration Created                                                  │
│      08/10/2025, 09:00 AM                                                  │
│                                                                            │
│  🟢  Approved                                                              │
│      08/10/2025, 09:15 AM by admin@gmail.com                              │
│                                                                            │
│  🔵  Attended Event                                                        │
│      08/10/2025, 02:00 PM by admin@gmail.com                              │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘
```

---

## Mobile View

### Dashboard (Mobile)
```
┌────────────────┐
│  Admin Panel   │
│  [☰ Menu]      │
├────────────────┤
│  ┌──────────┐  │
│  │  Total   │  │
│  │   👥     │  │
│  │   125    │  │
│  └──────────┘  │
│  ┌──────────┐  │
│  │ Pending  │  │
│  │    ⏰    │  │
│  │    45    │  │
│  └──────────┘  │
│  ┌──────────┐  │
│  │ Approved │  │
│  │    ✅    │  │
│  │    60    │  │
│  └──────────┘  │
│  ┌──────────┐  │
│  │ Rejected │  │
│  │    ❌    │  │
│  │    15    │  │
│  └──────────┘  │
│  ┌──────────┐  │
│  │ Attended │  │
│  │    🎫    │  │
│  │    5     │  │
│  └──────────┘  │
└────────────────┘
```

### Action Buttons (Mobile)
```
┌────────────────┐
│  ⚠️ Pending    │
│  approval      │
├────────────────┤
│  [✅ Approve]  │
│                │
│  [❌ Reject]   │
└────────────────┘
```

### Dialogs (Mobile)
```
┌────────────────┐
│  ❌ Reject     │
├────────────────┤
│  Reason *      │
│  ┌──────────┐  │
│  │          │  │
│  │          │  │
│  │          │  │
│  └──────────┘  │
│                │
│  [ Cancel ]    │
│  [ Confirm ]   │
└────────────────┘
```

---

## Color Scheme

### Status Colors:
```
Pending:  🟡 #EAB308 (Yellow)
Approved: 🟢 #22C55E (Green)
Rejected: 🔴 #EF4444 (Red)
Attended: 🔵 #3B82F6 (Blue)
```

### Button Colors:
```
Primary:     #3B82F6 (Blue)
Success:     #22C55E (Green)
Destructive: #EF4444 (Red)
Warning:     #EAB308 (Yellow)
```

### Badge Backgrounds:
```
Pending:  bg-yellow-500 text-white
Approved: bg-success text-success-foreground
Rejected: bg-destructive text-destructive-foreground
Attended: bg-primary text-primary-foreground
```

---

## Toast Notifications

### Success Messages:
```
┌────────────────────────────────────────┐
│  ✅ Success                            │
│  Registration approved and WhatsApp    │
│  message sent!                         │
└────────────────────────────────────────┘
```

### Warning Messages:
```
┌────────────────────────────────────────┐
│  ⚠️ Warning                            │
│  Registration approved but WhatsApp    │
│  failed: Invalid access token          │
└────────────────────────────────────────┘
```

### Error Messages:
```
┌────────────────────────────────────────┐
│  ❌ Error                              │
│  Failed to approve registration.       │
│  Please try again.                     │
└────────────────────────────────────────┘
```

### Info Messages:
```
┌────────────────────────────────────────┐
│  ℹ️ Info                               │
│  Sending approval message via          │
│  WhatsApp...                           │
└────────────────────────────────────────┘
```

---

## Loading States

### During Approval:
```
[ ⏳ Processing... ]
```

### During WhatsApp Send:
```
[ ⏳ Sending WhatsApp... ]
```

### During Deletion:
```
[ ⏳ Deleting... ]
```

---

## Icon Reference

```
✅ CheckCircle    - Approval, Success
❌ Ban            - Reject, Rejection
⏰ Clock          - Pending
🎫 UserCheck      - Attended
👁️ Eye            - View Details
🗑️ Trash2         - Delete
📱 MessageSquare  - WhatsApp Message
ℹ️ AlertCircle    - Information
⚠️ AlertTriangle  - Warning
🔍 Search         - Search
📥 Download       - Export CSV
🚪 LogOut         - Sign Out
```

---

## Responsive Breakpoints

```
Mobile:      < 640px   (1 column)
Tablet:      640-1024px (2-3 columns)
Desktop:     > 1024px   (Full layout)
```

### Stats Cards:
```
Mobile:  1 column (stacked)
Tablet:  2-3 columns
Desktop: 5 columns (row)
```

### Registration Cards:
```
Mobile:  1 card per row
Tablet:  1-2 cards per row
Desktop: 1 card per row (list view)
```

---

## Accessibility

### Keyboard Navigation:
- `Tab` - Navigate between elements
- `Enter` - Activate button/link
- `Esc` - Close dialog
- `Space` - Toggle checkbox/radio

### ARIA Labels:
- All buttons have descriptive labels
- Form inputs have associated labels
- Status badges have role="status"
- Dialogs have proper ARIA attributes

### Screen Reader Support:
- Status changes announced
- Error messages read aloud
- Button purposes clearly stated
- Form validation messages accessible

---

**Developed by DREAM TEAM SERVICES**  
https://thedreamteamservices.com
