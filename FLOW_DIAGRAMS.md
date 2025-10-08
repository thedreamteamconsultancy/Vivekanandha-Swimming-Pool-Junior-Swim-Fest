# System Flow Diagrams

## Complete Registration & Approval Workflow

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                    USER REGISTRATION FLOW                   ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

    ┌─────────────┐
    │   HOMEPAGE  │
    └──────┬──────┘
           │ Click "Register Now"
           ▼
    ┌─────────────────────┐
    │  STEP 1: DETAILS    │
    │  - Student Name     │
    │  - Father Name      │
    │  - Contact Info     │
    │  - Age Group        │
    └──────┬──────────────┘
           │
           ▼
    ┌─────────────────────┐
    │ STEP 2: EVENTS      │
    │  Select Swimming    │
    │  Events (1-3)       │
    └──────┬──────────────┘
           │
           ▼
    ┌─────────────────────┐
    │ STEP 3: DOCUMENTS   │
    │  - Upload Aadhaar   │
    │  - Upload DOB Proof │
    └──────┬──────────────┘
           │
           ▼
    ┌─────────────────────┐
    │ STEP 4: PAYMENT     │
    │  - View Summary     │
    │  - Generate QR Code │
    │  - Show UPI Link    │
    └──────┬──────────────┘
           │
           ▼
    ┌─────────────────────┐
    │  USER PAYS VIA UPI  │
    │  (External App)     │
    └──────┬──────────────┘
           │
           ▼
    ┌─────────────────────┐
    │  ENTER UTR NUMBER   │
    │  Transaction ID     │
    └──────┬──────────────┘
           │
           ▼
    ┌─────────────────────┐
    │ SUBMIT TO FIREBASE  │
    │ Status: PENDING     │
    │ Payment: AWAITING   │
    └──────┬──────────────┘
           │
           ▼
    ┌─────────────────────┐
    │ STEP 5: CONFIRM     │
    │  - Show Reg ID      │
    │  - Show QR Code     │
    │  - Download Receipt │
    └─────────────────────┘


┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                     ADMIN APPROVAL FLOW                     ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

    ┌─────────────────┐
    │  ADMIN LOGIN    │
    │  Authenticate   │
    └────────┬────────┘
             │
             ▼
    ┌─────────────────────────┐
    │   ADMIN DASHBOARD       │
    │  ┌──────────────────┐   │
    │  │ Total: 10        │   │
    │  │ Pending: 5       │   │
    │  │ Approved: 3      │   │
    │  │ Attended: 2      │   │
    │  └──────────────────┘   │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  FILTER: PENDING        │
    │  (Show only pending)    │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  CLICK REGISTRATION     │
    │  View Details           │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────────────┐
    │   REGISTRATION DETAIL PAGE      │
    │  ┌───────────────────────────┐  │
    │  │ Status: PENDING           │  │
    │  │ Student Info              │  │
    │  │ Event Details             │  │
    │  │ Payment Info (UTR)        │  │
    │  │ Documents (View)          │  │
    │  └───────────────────────────┘  │
    └────────┬────────────────────────┘
             │
             ▼
    ┌─────────────────────────────────┐
    │  VERIFY PAYMENT                 │
    │  - Check UTR Number             │
    │  - Verify Amount                │
    │  - Review Documents             │
    └────────┬────────────────────────┘
             │
             ▼
    ┌─────────────────────────────────┐
    │  CLICK "APPROVE REGISTRATION"   │
    └────────┬────────────────────────┘
             │
             ▼
    ┌─────────────────────────────────┐
    │  CONFIRMATION DIALOG            │
    │  - Show Reg ID                  │
    │  - Show Amount                  │
    │  - Show UTR                     │
    └────────┬────────────────────────┘
             │
             ▼
    ┌─────────────────────────────────┐
    │  CLICK "CONFIRM APPROVAL"       │
    └────────┬────────────────────────┘
             │
             ▼
    ┌─────────────────────────────────┐
    │  FIREBASE UPDATE                │
    │  - Status: APPROVED             │
    │  - Payment: PAID                │
    │  - Generate Invitation ID       │
    │  - Record Admin & Timestamp     │
    └────────┬────────────────────────┘
             │
             ▼
    ┌─────────────────────────────────┐
    │  SUCCESS!                       │
    │  Invitation ID: INV12345678     │
    └─────────────────────────────────┘


┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                   EVENT DAY - ATTENDANCE                    ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

    ┌─────────────────────────┐
    │  PARTICIPANT ARRIVES    │
    │  Shows Reg/Invite ID    │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  ADMIN DASHBOARD        │
    │  Filter: APPROVED       │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  SEARCH BY ID           │
    │  Find Registration      │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  OPEN DETAIL PAGE       │
    │  Status: APPROVED       │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  CLICK "MARK ATTENDED"  │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  FIREBASE UPDATE        │
    │  - Status: ATTENDED     │
    │  - Record Timestamp     │
    │  - Record Admin         │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  ATTENDANCE CONFIRMED!  │
    │  Participant Can Enter  │
    └─────────────────────────┘
```

---

## Status Lifecycle Diagram

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                     STATUS TRANSITIONS                      ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

  ╔════════════╗
  ║  PENDING   ║  ← User submits registration + UTR
  ║            ║    Payment Status: awaiting_verification
  ║  (Yellow)  ║    Invitation ID: null
  ╚════════════╝
        │
        │ Admin Action: Approve Registration
        │ - Verifies payment & UTR
        │ - Generates Invitation ID
        │ - Records approvedAt, approvedBy
        │
        ▼
  ╔════════════╗
  ║  APPROVED  ║  ← Payment verified & approved
  ║            ║    Payment Status: paid
  ║  (Green)   ║    Invitation ID: INV12345678
  ╚════════════╝
        │
        │ Admin Action: Mark as Attended
        │ - Participant arrives at event
        │ - Shows Reg/Invitation ID
        │ - Records attendedAt, attendedBy
        │
        ▼
  ╔════════════╗
  ║  ATTENDED  ║  ← Participated in event
  ║            ║    Event completed
  ║  (Blue)    ║    Final status
  ╚════════════╝
```

---

## Database Schema Visual

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                  FIRESTORE DOCUMENT STRUCTURE               ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

registrations/
  └── {documentId}
       ├── regID: "SWIM12345678"         (Registration ID)
       ├── invitationId: "INV12345678"   (Generated on approval)
       │
       ├── [Participant Info]
       │    ├── studentName: string
       │    ├── fatherName: string
       │    ├── occupation: string
       │    ├── address: string
       │    ├── phone: string
       │    └── email: string
       │
       ├── [Event Info]
       │    ├── ageGroup: string
       │    ├── selectedEvents: [array]
       │    ├── registrationFee: number
       │    ├── eventsFee: number
       │    └── totalAmount: number
       │
       ├── [Status]
       │    ├── status: "pending|approved|attended"
       │    └── paymentStatus: "pending|awaiting_verification|paid|failed"
       │
       ├── [Payment Details]
       │    └── paymentRef:
       │         ├── txnToken: string
       │         ├── upiLink: string
       │         ├── qrUrl: string (base64)
       │         └── utr: string (Transaction ID)
       │
       ├── [Documents]
       │    └── attachments:
       │         ├── aadhaarUrl: string (Firebase Storage URL)
       │         └── dobUrl: string (Firebase Storage URL)
       │
       └── [Audit Trail]
            ├── createdAt: timestamp
            ├── updatedAt: timestamp
            ├── approvedAt: timestamp
            ├── approvedBy: string (admin email)
            ├── attendedAt: timestamp
            └── attendedBy: string (admin email)
```

---

## User Interface Hierarchy

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                     PAGE STRUCTURE                          ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

PUBLIC ROUTES
├── / (Homepage)
│   ├── Hero Section
│   ├── Events List
│   └── Register Button → /register
│
├── /register (Registration Form)
│   ├── Step 1: Participant Details
│   ├── Step 2: Event Selection
│   ├── Step 3: Document Upload
│   ├── Step 4: Payment
│   │   ├── Payment Summary
│   │   ├── QR Code Modal
│   │   └── UTR Input Modal
│   └── Step 5: Confirmation
│
└── /admin/login (Admin Login)
    └── Email/Password Authentication

PROTECTED ROUTES (Admin Only)
├── /admin/dashboard
│   ├── Statistics Cards
│   │   ├── Total Registrations
│   │   ├── Pending Count
│   │   ├── Approved Count
│   │   └── Attended Count
│   ├── Search & Filter Bar
│   ├── Status Tabs
│   │   ├── All
│   │   ├── Pending
│   │   ├── Approved
│   │   └── Attended
│   ├── Registration List
│   │   └── Card per Registration
│   │       ├── Name & Status Badge
│   │       ├── Reg ID & Invitation ID
│   │       ├── Contact Info
│   │       └── "View Details" Button
│   └── Export CSV Button
│
└── /admin/registration/:regID
    ├── Header with Back Button
    ├── Status Card
    │   ├── Status Icon & Badge
    │   ├── Participant Name
    │   └── Reg ID & Invitation ID
    ├── Action Alert (Contextual)
    │   ├── Approve Button (if pending)
    │   └── Mark Attended Button (if approved)
    ├── Detail Cards Grid
    │   ├── Participant Information
    │   ├── Event Details
    │   ├── Payment Information
    │   └── Uploaded Documents
    └── Timeline Card
        ├── Registration Created
        ├── Approved (if applicable)
        └── Attended (if applicable)
```

---

## Component Interaction Flow

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃              COMPONENT DATA FLOW                            ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

Register Page
    │
    ├─► [State: registrationData]
    │    └─► Shared across all steps
    │
    ├─► ParticipantDetails
    │    ├── Collects: name, contact, age group
    │    └── Updates: registrationData
    │
    ├─► EventSelection
    │    ├── Shows: available events
    │    └── Updates: selectedEvents[]
    │
    ├─► DocumentUpload
    │    ├── Uploads to: Firebase Storage
    │    └── Updates: aadhaarUrl, dobUrl
    │
    ├─► PaymentStep
    │    ├── Generates: UPI QR, regID
    │    ├── Shows: Payment Modal
    │    ├── Shows: UTR Input Modal
    │    └── Creates: Firestore Document
    │
    └─► ConfirmationStep
         └── Displays: regID, status, receipt

Admin Dashboard
    │
    ├─► [State: registrations[]]
    │    └─► Fetched from Firestore
    │
    ├─► Statistics Cards
    │    └── Computed from registrations[]
    │
    ├─► Filter & Search
    │    └── Updates: filteredRegistrations[]
    │
    └─► Registration Cards
         └── Click → Navigate to Detail Page

Admin Registration Detail
    │
    ├─► [State: registration]
    │    └─► Fetched by regID
    │
    ├─► Status Display
    │    └── Shows current status & badges
    │
    ├─► Action Buttons (Conditional)
    │    ├── Approve Modal
    │    │    └── Updates Firestore
    │    └── Mark Attended Button
    │         └── Updates Firestore
    │
    └─► Detail Sections
         ├── Participant Info
         ├── Event Details
         ├── Payment Info
         ├── Documents
         └── Timeline
```

---

**Developed by DREAM TEAM SERVICES**  
https://thedreamteamservices.com
