# 🏊‍♂️ Swim Fest Registration System

A complete registration management system with **secure payment processing**, approval workflow, and WhatsApp notifications.

## 🎯 Features

- ✅ **User Registration** - Multi-step form with event selection
- ✅ **Enhanced Payment System** - Secure, dynamic, non-editable UPI payments *(New!)*
- ✅ **Document Upload** - Aadhaar and DOB proof upload
- ✅ **Admin Dashboard** - Complete registration management
- ✅ **Approval/Rejection Workflow** - Review and approve/reject registrations
- ✅ **WhatsApp Notifications** - Automatic approval/rejection messages
- ✅ **Status Tracking** - Pending → Approved/Rejected → Attended
- ✅ **Audit Trail** - Complete timeline of all actions
- ✅ **CRUD Operations** - Create, Read, Update, Delete registrations
- ✅ **Export to CSV** - Download registration data

## 💳 Payment System Highlights *(Enhanced)*

### Key Features:
- ✨ **Dynamic Amount Calculation** - Auto-calculates based on events (₹100 registration + ₹100 per event)
- ✨ **Non-Editable Amount** - Locked and secure, cannot be modified
- ✨ **Correct UPI Details** - 6303075443@upi (Killy Uma Maheswari)
- ✨ **High-Quality QR Codes** - 400×400 with error correction
- ✨ **Multiple Payment Methods** - QR scan, direct UPI app, or copy link
- ✨ **Mobile & Desktop Optimized** - Works seamlessly on all devices
- ✨ **UTR Verification** - Transaction ID collection for admin verification
- ✨ **Security Indicators** - Clear badges showing locked amounts

**📖 Detailed Guide:** See [PAYMENT_SYSTEM_FIXED.md](./PAYMENT_SYSTEM_FIXED.md)  
**📋 Quick Reference:** See [PAYMENT_QUICK_REFERENCE.md](./PAYMENT_QUICK_REFERENCE.md)

## 📱 Admin Features

### Registration Management:
- View all registrations with filters (All, Pending, Approved, Rejected, Attended)
- Search by name, phone, registration ID, or invitation ID
- Approve or reject pending registrations
- Mark approved registrations as attended
- Delete registrations with confirmation
- Export data to CSV

### Approval Workflow:
- **Approve**: Verify payment → Approve → WhatsApp approval message sent automatically
- **Reject**: Enter rejection reason → Reject → WhatsApp rejection message with reason sent

### WhatsApp Integration:
- Automatic approval messages
- Automatic rejection messages with custom reason
- Phone number auto-formatting (+91 prefix for India)
- Delivery status tracking

## 🚀 Quick Start

### Development Mode (No WhatsApp Setup Required):
```bash
npm install
npm run dev
```
WhatsApp messages will be logged to console in development mode.

### Production Mode (With WhatsApp):
1. Set up WhatsApp Business API (see [WHATSAPP_APPROVAL_REJECTION.md](./WHATSAPP_APPROVAL_REJECTION.md))
2. Create `.env` file with WhatsApp credentials:
```env
VITE_WHATSAPP_API_URL=https://graph.facebook.com/v18.0
VITE_WHATSAPP_PHONE_ID=your_phone_number_id
VITE_WHATSAPP_ACCESS_TOKEN=your_access_token
```
3. Start the app:
```bash
npm run dev
```

## 📚 Documentation

- **[IMPLEMENTATION_COMPLETE.md](./IMPLEMENTATION_COMPLETE.md)** - Complete feature summary
- **[WHATSAPP_APPROVAL_REJECTION.md](./WHATSAPP_APPROVAL_REJECTION.md)** - WhatsApp setup & usage guide
- **[QUICK_START_APPROVAL.md](./QUICK_START_APPROVAL.md)** - Quick setup instructions
- **[VISUAL_GUIDE_APPROVAL.md](./VISUAL_GUIDE_APPROVAL.md)** - UI mockups & design reference

## 🔐 Admin Login

- **Email**: admin@gmail.com
- **Password**: admin@9692

## Project info

**Developer**: DREAM TEAM SERVICES  
**Website**: https://thedreamteamservices.com

---

## 💳 Payment System Configuration

### UPI Details:
```
UPI ID:       6303075443@upi
Payee Name:   Killy Uma Maheswari
Phone:        6303075443
```

### Fee Structure:
```
Registration Fee:  ₹100 (fixed)
Per Event Fee:     ₹100 per event
Maximum Events:    2

Examples:
1 Event:  ₹100 + (₹100 × 1) = ₹200
2 Events: ₹100 + (₹100 × 2) = ₹300
```

### How It Works:
1. **User selects events** → Amount auto-calculated
2. **Proceeds to payment** → QR code + UPI link generated
3. **Completes payment** → Via QR scan or direct UPI app
4. **Enters UTR** → Transaction ID for verification
5. **Admin verifies** → Approves/rejects based on payment

### Payment Methods Available:
- 📱 **Direct UPI App** - One-click payment on mobile
- 🔲 **QR Code** - Scan and pay (400×400 high quality)
- 📋 **Copy Link** - Manual paste in UPI app

### Security Features:
- 🔒 Amount is **non-editable** (locked at calculated value)
- 🔒 Recipient details **fixed** (cannot be changed)
- 🔒 Unique Registration ID for each transaction
- 🔒 UTR verification required
- 🔒 Admin approval mandatory

**📖 Complete Guide:** [PAYMENT_SYSTEM_FIXED.md](./PAYMENT_SYSTEM_FIXED.md)

---

## How can I edit this code?

**Use your preferred IDE**

You can clone this repo and push changes.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

You can deploy this project using any hosting service that supports Vite applications, such as Vercel, Netlify, or GitHub Pages.

## Developed by

This project was developed by **DREAM TEAM SERVICES**  
Visit us at: https://thedreamteamservices.com
