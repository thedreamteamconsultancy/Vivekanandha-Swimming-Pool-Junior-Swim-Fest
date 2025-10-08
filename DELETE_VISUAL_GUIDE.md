# Delete Feature - Visual Guide

## 🎨 UI Components Overview

### 1. Delete Button on Dashboard

```
┌────────────────────────────────────────────────────────────┐
│ Registration Card                                          │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  👤 John Doe                [Pending]  [ID: INV123456]    │
│                                                            │
│  Reg ID: SWIM12345678                    [View Details] 🗑️│
│  Phone: 9876543210                                        │
│  Age Group: U-8 | Events: 3                              │
│  Amount: ₹500                                             │
│                                                            │
└────────────────────────────────────────────────────────────┘
                                                      👆
                                               Delete Icon Button
```

**Features:**
- Ghost button with trash icon
- Red color (destructive theme)
- Hover effect: light red background
- Positioned at the right side
- Prevents card click propagation

---

### 2. Delete Button on Detail Page

```
┌────────────────────────────────────────────────────────────┐
│ Registration Details                                       │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  ✓  John Doe                                              │
│     Reg ID: SWIM12345678                                  │
│     Invitation ID: INV12345678                            │
│                                                            │
│     [Status: PENDING] [Payment: AWAITING_VERIFICATION] 🗑️  │
│                                                            │
└────────────────────────────────────────────────────────────┘
                                                      👆
                                               Delete Icon Button
```

**Features:**
- Icon-only button
- Located next to status badges
- Red color on hover
- Tooltip: "Delete Registration"

---

### 3. Delete Confirmation Dialog

```
┌───────────────────────────────────────────────┐
│  🗑️ Delete Registration                       │
├───────────────────────────────────────────────┤
│                                               │
│  Are you sure you want to delete this        │
│  registration? This action cannot be undone.  │
│  All data including participant information,  │
│  documents, and payment details will be       │
│  permanently removed.                         │
│                                               │
│  ┌─────────────────────────────────────────┐ │
│  │ Registration ID: SWIM12345678           │ │
│  │ Student Name: John Doe                  │ │
│  │ Status: PENDING                         │ │
│  └─────────────────────────────────────────┘ │
│                                               │
│            [Cancel]  [🗑️ Delete]              │
└───────────────────────────────────────────────┘
```

**Features:**
- Red title with trash icon
- Clear warning message
- Preview of registration details
- Gray background for details section
- Two action buttons (Cancel/Delete)
- Delete button in red (destructive)

---

## 🎬 User Interaction Flow

### Scenario 1: Delete from Dashboard

```
Step 1: View Dashboard
┌─────────────────────────────────┐
│ Admin Dashboard                 │
│                                 │
│ [All] [Pending] [Approved]     │
│                                 │
│ ┌─────────────────────────┐    │
│ │ John Doe    [Pending]   │🗑️  │ ← Click delete icon
│ │ SWIM12345678            │    │
│ └─────────────────────────┘    │
└─────────────────────────────────┘

Step 2: Confirmation Dialog Appears
┌─────────────────────────────────┐
│ 🗑️ Delete Registration          │
│                                 │
│ Warning message...              │
│                                 │
│ Registration details shown      │
│                                 │
│ [Cancel] [Delete]               │ ← Choose action
└─────────────────────────────────┘

Step 3a: If Cancel
┌─────────────────────────────────┐
│ Admin Dashboard                 │
│                                 │
│ Registration still visible      │ ← No changes
│                                 │
└─────────────────────────────────┘

Step 3b: If Confirm Delete
┌─────────────────────────────────┐
│ ✓ Registration deleted          │ ← Toast notification
│                                 │
│ Admin Dashboard                 │
│                                 │
│ Registration removed            │ ← List updated
│                                 │
└─────────────────────────────────┘
```

### Scenario 2: Delete from Detail Page

```
Step 1: View Registration Details
┌─────────────────────────────────┐
│ ← Back to Dashboard             │
│                                 │
│ Registration Details            │
│                                 │
│ John Doe                        │
│ [Status: PENDING]          🗑️   │ ← Click delete icon
│                                 │
│ [Participant Information]       │
│ [Event Details]                 │
│ [Payment Information]           │
└─────────────────────────────────┘

Step 2: Confirmation Dialog
┌─────────────────────────────────┐
│ 🗑️ Delete Registration          │
│                                 │
│ Are you sure?                   │
│                                 │
│ SWIM12345678 | John Doe         │
│                                 │
│ [Cancel] [Delete Registration]  │ ← Choose action
└─────────────────────────────────┘

Step 3: After Deletion
┌─────────────────────────────────┐
│ ✓ Registration deleted          │ ← Toast notification
│                                 │
│ Redirecting to dashboard...     │
│                                 │
│ ↓                               │
│                                 │
│ Admin Dashboard                 │ ← Redirected
└─────────────────────────────────┘
```

---

## 🎨 Color Scheme

### Delete Button:
```
Normal State:
- Text Color: rgb(239, 68, 68) - Red 500
- Background: Transparent
- Border: None

Hover State:
- Text Color: rgb(239, 68, 68) - Red 500
- Background: rgba(239, 68, 68, 0.1) - Red with 10% opacity
- Border: None

Active/Focus State:
- Same as hover with slight shadow
```

### Confirmation Dialog:
```
Title:
- Color: rgb(239, 68, 68) - Destructive Red
- Icon: Trash2 (red)

Description:
- Color: rgb(115, 115, 115) - Muted Foreground

Preview Card:
- Background: rgb(250, 250, 250) - Muted
- Border: 1px solid rgb(229, 229, 229)

Delete Button:
- Background: rgb(239, 68, 68) - Destructive
- Text: White
- Hover: rgb(220, 38, 38) - Darker red
```

---

## 📱 Responsive Design

### Mobile View (< 768px):

```
Dashboard:
┌──────────────────────┐
│ Registration Card    │
│                      │
│ John Doe [Pending]   │
│                      │
│ SWIM12345678         │
│ Phone: 9876543210    │
│                      │
│ [View Details]       │
│            🗑️         │ ← Delete icon below
└──────────────────────┘

Detail Page:
┌──────────────────────┐
│ John Doe             │
│                      │
│ [Status: PENDING]    │
│                 🗑️    │ ← Icon on same line
│                      │
│ [Participant Info]   │
└──────────────────────┘

Dialog:
┌──────────────────────┐
│ 🗑️ Delete            │
│                      │
│ Warning message      │
│                      │
│ Details (stacked)    │
│                      │
│ [Cancel]             │
│ [Delete]             │ ← Full width buttons
└──────────────────────┘
```

### Tablet/Desktop View (≥ 768px):

```
Dashboard:
┌────────────────────────────────────────┐
│ John Doe [Pending]    [View Details] 🗑️ │
│ Info...                                │
└────────────────────────────────────────┘

Detail Page:
┌────────────────────────────────────────┐
│ John Doe                               │
│ [Status: PENDING] [Payment: ...] 🗑️     │
└────────────────────────────────────────┘

Dialog:
┌────────────────────────────────────────┐
│ 🗑️ Delete Registration                 │
│                                        │
│ Warning message                        │
│                                        │
│ Details section                        │
│                                        │
│            [Cancel]  [Delete]          │
└────────────────────────────────────────┘
```

---

## 🔄 Loading States

### During Deletion:

```
Button State:
┌──────────────────────────┐
│ ⟳ Deleting...            │ ← Spinner + text
└──────────────────────────┘

Dialog State:
┌───────────────────────────────────────┐
│ 🗑️ Delete Registration                │
│                                       │
│ Details...                            │
│                                       │
│ [Cancel ✓] [⟳ Deleting...]           │ ← Disabled cancel
└───────────────────────────────────────┘
```

**Features:**
- Spinner animation
- "Deleting..." text
- Both buttons disabled
- Prevents double-clicks

---

## ✨ Animation & Transitions

### Button Hover:
```css
transition: all 0.2s ease-in-out;
```
- Smooth color transition
- Background fade-in
- Scale: 1.0 → 1.05 (subtle)

### Dialog Appearance:
```css
animation: fade-in 0.15s ease-out;
```
- Fade in from transparent
- Slide up slightly (5px)

### Dialog Disappearance:
```css
animation: fade-out 0.15s ease-in;
```
- Fade out to transparent
- Slide down slightly (5px)

### Toast Notification:
```css
animation: slide-in-right 0.3s ease-out;
```
- Slides in from right
- Fades in simultaneously
- Auto-dismiss after 3 seconds

---

## 🧪 Interactive States

### Delete Button States:

1. **Default**
   - Trash icon visible
   - Gray color
   - No background

2. **Hover**
   - Red color
   - Light red background
   - Cursor: pointer

3. **Active (Click)**
   - Slightly darker red
   - More opaque background

4. **Disabled**
   - Gray color (muted)
   - Cursor: not-allowed
   - No hover effects

5. **Loading**
   - Spinner replaces icon
   - "Deleting..." text
   - Disabled state

---

## 📋 Accessibility Features

### Keyboard Navigation:
```
Tab Order:
1. View Details button
2. Delete button
3. (In Dialog) Cancel button
4. (In Dialog) Delete button
```

### ARIA Labels:
```html
<Button
  aria-label="Delete registration"
  title="Delete Registration"
>
  <Trash2 />
</Button>
```

### Screen Reader Announcements:
- "Delete registration button"
- "Warning: This action cannot be undone"
- "Registration deleted successfully" (toast)

### Keyboard Shortcuts:
- **Tab**: Navigate between buttons
- **Enter/Space**: Activate button
- **Escape**: Close dialog

---

## 🎯 Visual Hierarchy

### Priority Levels:

1. **Primary Action**: View Details (outline button)
2. **Secondary Action**: Delete (icon button)
3. **Confirmation**: Delete (solid red button)

### Visual Weight:
```
View Details Button: ████░░ (Medium)
Delete Icon:         ██░░░░ (Light)
Delete in Dialog:    ██████ (Heavy - Destructive)
```

---

## 💡 Design Decisions

### Why Icon-Only Button?
- ✅ Saves space
- ✅ Universally recognized (trash = delete)
- ✅ Reduces visual clutter
- ✅ Works on mobile and desktop

### Why Confirmation Dialog?
- ✅ Prevents accidental deletions
- ✅ Shows what will be deleted
- ✅ Industry standard pattern
- ✅ Gives users chance to reconsider

### Why Red Color?
- ✅ Universally associated with danger
- ✅ Signals destructive action
- ✅ Matches theme's destructive color
- ✅ High contrast and visibility

---

## 🔍 Comparison with Other Actions

```
Action Hierarchy:
┌─────────────────────────────────────┐
│ View Details (Primary)              │ ← Blue/Default
│ Approve (Success)                   │ ← Green
│ Mark Attended (Primary)             │ ← Blue
│ Delete (Destructive)                │ ← Red
└─────────────────────────────────────┘

Visual Weight:
View Details:    [████████░░] Solid button
Approve:         [████████░░] Solid button
Mark Attended:   [████████░░] Solid button
Delete:          [████░░░░░░] Icon only (lighter)
Delete Confirm:  [██████████] Solid destructive (heaviest)
```

---

## 📊 Component Breakdown

### Dashboard Delete Flow:
```
Dashboard Component
  └── Registration Card
      └── Action Buttons Container
          ├── View Details Button
          └── Delete Icon Button
              └── onClick → handleDeleteClick()

Delete Confirmation Dialog
  ├── AlertDialogHeader
  │   ├── Title (with icon)
  │   └── Description
  ├── Preview Card
  │   └── Registration Details
  └── AlertDialogFooter
      ├── Cancel Button
      └── Delete Button → handleDeleteConfirm()
```

### Detail Page Delete Flow:
```
Registration Detail Component
  └── Status Card
      ├── Participant Info
      ├── Status Badges
      └── Delete Icon Button
          └── onClick → setShowDeleteDialog(true)

Delete Confirmation Dialog
  ├── AlertDialogHeader
  ├── Preview Section
  └── AlertDialogFooter
      └── Delete Button → handleDelete()
          └── Navigate to Dashboard
```

---

**Visual Guide Complete! 🎨**

All UI components are consistently styled and follow Material Design and accessibility best practices.

---

**Developed by DREAM TEAM SERVICES**  
https://thedreamteamservices.com
