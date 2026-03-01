# Settings Page Architecture

## Overview

The Settings page allows users to manage their account, billing, preferences, and integrations. This document outlines the architecture for a premium, comprehensive settings experience.

---

## Current State

**4 Tabs:**
- Profile (avatar, name, email, security)
- Billing (current plan, usage stats, invoices)
- Brand Voice (AI persona selection)
- Notifications (email preferences)

**Strengths:**
- Clean tab-based navigation
- Good usage stats in billing
- Brand voice is unique feature

---

## Industry Best Practices (2026)

| Practice | Description |
|----------|-------------|
| **Progressive Disclosure** | Show basic options first, advanced on demand |
| **Search Settings** | Allow users to search for specific settings |
| **Clear Organization** | Group related settings logically |
| **Visual Hierarchy** | Use icons and sections to guide attention |
| **Mobile-First** | Responsive design for all devices |
| **Immediate Feedback** | Show save confirmation instantly |
| **Danger Zone** | Separate destructive actions clearly |

---

## Proposed Enhancements

### 1. Navigation Enhancement

Add sidebar navigation for larger screens with nested sections:

```
├─ Account
│  ├─ Profile
│  ├─ Security
│  └─ Preferences
├─ Billing
│  ├─ Subscription
│  ├─ Usage
│  └─ Invoices
├─ Content
│  ├─ Brand Voice
│  ├─ Default Settings
│  └─ Templates
├─ Notifications
│  ├─ Email
│  ├─ In-App
│  └─ Webhooks
└─ Advanced
   ├─ API Keys
   ├─ Danger Zone
   └─ Data Export
```

### 2. New Sections

#### API Keys Section
| Component | Description |
|-----------|-------------|
| **Generate Key** | Create new API key with description |
| **Key List** | Show masked keys with scopes |
| **Usage Stats** | Requests per key |
| **Revoke** | Delete key with confirmation |

#### Preferences Section
| Setting | Type |
|---------|------|
| Theme | Light / Dark / System |
| Language | Dropdown |
| Timezone | Dropdown with search |
| Date Format | Radio group |
| Default Editor | Rich / Markdown |

#### Danger Zone Section
| Action | Description |
|--------|-------------|
| Export Data | Download all user data (GDPR) |
| Delete Account | With confirmation modal |
| Reset Settings | Restore defaults |

### 3. Profile Section Enhancements

- Add social links (LinkedIn, Twitter, Website)
- Add bio/about field
- Two-factor authentication toggle
- Connected login providers display

### 4. Billing Section Enhancements

- Add payment method display (last 4 digits)
- Add "Update Payment" button
- Show next billing date prominently
- Add cancellation flow

### 5. Search Settings

- Global search input at top
- Filter settings as you type
- Highlight matching sections

---

## UI/UX Recommendations

### Desktop Layout
- Sidebar navigation (left, 240px)
- Content area (right, fluid)
- Sticky save button
- Breadcrumb trail

### Mobile Layout
- Collapsible accordion sections
- Full-width content area
- Floating save button
- Back navigation

### Visual Design
- Section cards with icons
- Status badges (Active, Inactive, Error)
- Progress indicators for usage
- Toast notifications for saves

---

## Proposed Changes

### [MODIFY] [page.tsx](file:///c:/Users/Gabriel/Desktop/Web%20Apps/Autoblogger%20V1/app/dashboard/settings/page.tsx)
- Add sidebar navigation component
- Add Preferences tab
- Add API Keys tab
- Add Danger Zone section
- Enhance Profile with social links

### [NEW] settings-sidebar.tsx
- Sidebar navigation with nested sections
- Active state highlighting
- Mobile-friendly collapsible

### [NEW] api-keys-section.tsx
- API key management UI
- Generate, view, revoke keys

### [NEW] preferences-section.tsx
- Theme, language, timezone settings

### [NEW] danger-zone-section.tsx
- Account deletion, data export

---

## Verification
- Page loads with new sections
- Settings save correctly
- API keys can be generated (mock)
- Danger zone has proper confirmations
