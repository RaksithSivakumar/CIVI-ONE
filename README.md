# CIVI-ONE - Unified Smart Governance Platform

A production-ready SaaS application for managing civic utility services (Electricity, Gas, Municipal services) with role-based access control, real-time complaint tracking, and integrated payment processing.

## Project Overview

CIVI-ONE is a comprehensive government-tech platform designed to streamline citizen interactions with multiple civic departments. It provides a unified interface for bill payments, complaint registration, service request tracking, and administrative oversight.

### Core Features

- **Multi-Role System**: Citizen, Officer, and Admin roles with specialized dashboards
- **OTP-Based Authentication**: Secure login with OTP verification and Aadhaar validation
- **Bill Management**: View, track, and pay bills for Electricity, Gas, and Municipal services
- **Complaint Management**: File, track, and resolve service requests with real-time status updates
- **Payment Processing**: Mock UPI, Debit Card, and Net Banking payment methods
- **Analytics Dashboard**: Comprehensive admin analytics with charts and metrics
- **Activity Logging**: Complete audit trail of all system activities

## Tech Stack

- **Frontend**: Next.js 14, React 19.2, TypeScript
- **Styling**: Tailwind CSS 4.2, ShadCN UI, Framer Motion
- **State Management**: React Context + Hooks
- **API**: Next.js App Router with API routes
- **Authentication**: JWT-based with jose library
- **Database**: Mock JSON data structure (ready for MongoDB/PostgreSQL integration)
- **Charts**: Recharts for data visualization

## Project Structure

```
app/
├── api/
│   ├── auth/
│   │   ├── login/route.ts
│   │   ├── verify-otp/route.ts
│   │   └── verify-aadhaar/route.ts
│   ├── bills/route.ts
│   ├── complaints/route.ts
│   ├── payments/route.ts
│   └── users/route.ts
├── auth/
│   └── page.tsx                    # Main authentication page
├── dashboard/
│   ├── citizen/
│   │   ├── page.tsx               # Citizen dashboard
│   │   ├── [department]/          # Department-specific pages
│   │   ├── complaints/            # Complaint management
│   │   ├── payments/              # Payment history & bill payment
│   │   └── receipts/              # Receipt downloads
│   ├── officer/
│   │   ├── page.tsx               # Officer dashboard
│   │   ├── assigned/              # Assigned complaints
│   │   └── complaints/            # All complaints view
│   └── admin/
│       ├── page.tsx               # Admin dashboard
│       ├── analytics/             # Advanced analytics
│       ├── users/                 # User management
│       └── system/                # System health & logs
├── page.tsx                        # Home redirect
└── layout.tsx                      # Root layout with providers

components/
├── auth/
│   ├── login-otp.tsx              # OTP login flow
│   ├── login-qr.tsx               # QR code login
│   └── role-selector.tsx           # Role selection & Aadhaar verification
├── layout/
│   ├── dashboard-layout.tsx        # Main dashboard layout
│   ├── sidebar.tsx                 # Navigation sidebar
│   └── topbar.tsx                  # Top navigation bar
├── dashboard/
│   ├── citizen/
│   │   ├── bill-card.tsx
│   │   ├── complaint-form.tsx
│   │   ├── payment-modal.tsx
│   │   └── bill-details.tsx
│   ├── officer/
│   │   ├── complaint-list.tsx
│   │   ├── complaint-detail.tsx
│   │   └── update-status.tsx
│   └── admin/
│       ├── analytics-charts.tsx
│       ├── user-table.tsx
│       ├── payment-logs.tsx
│       └── system-health.tsx
└── ui/                             # ShadCN UI components

lib/
├── types.ts                        # TypeScript types & interfaces
├── mock-data.ts                    # Mock database
├── auth.ts                         # Auth utilities (JWT, OTP, etc)
├── auth-context.tsx                # React Context for auth state
└── utils.ts                        # Utility functions

styles/
└── globals.css                     # Global styles with design tokens
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd civi-one
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Create `.env.local`:
   ```
   JWT_SECRET=your-secret-key-here
   NODE_ENV=development
   ```

4. **Run the development server**
   ```bash
   pnpm dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

## Demo Credentials

### Citizen Account
- **Email**: citizen-1@email.com
- **Role**: citizen
- **OTP**: 123456
- **Aadhaar**: Any valid format (XXXX-XXXX-XXXX)
- **Password**: password123 or 123456

### Officer Account
- **Email**: suresh.officer@electricity.gov.in
- **Role**: officer
- **OTP**: 123456
- **Aadhaar**: Any valid format
- **Password**: password123 or 123456

### Admin Account
- **Email**: admin@civi-one.gov.in
- **Role**: admin
- **OTP**: 123456
- **Aadhaar**: Any valid format
- **Password**: password123 or 123456

## Authentication Flow

### 1. OTP Login
```
User enters email → OTP sent → Enter 6-digit OTP (123456) → Select role → Login
```

### 2. QR Code Login
```
Open QR scanner → Simulate scan → Confirm details → Login
```

### 3. Aadhaar + Password
```
Select role → Enter Aadhaar → Verify → Enter password → Login
```

## API Documentation

### Authentication Endpoints

#### POST `/api/auth/login`
Login with email and role.

**Request**:
```json
{
  "email": "citizen-1@email.com",
  "role": "citizen"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "token": "eyJ...",
    "user": { /* user object */ },
    "expiresAt": 1708123456000
  }
}
```

#### POST `/api/auth/verify-otp`
Verify OTP code.

**Request**:
```json
{
  "otp": "123456"
}
```

#### POST `/api/auth/verify-aadhaar`
Verify Aadhaar number.

**Request**:
```json
{
  "aadhaar": "1234-5678-9012"
}
```

### Bills Endpoints

#### GET `/api/bills`
Fetch bills for a user.

**Query Parameters**:
- `userId`: User ID (required for citizens)
- `type`: 'electricity' | 'gas' | 'municipal'

**Response**:
```json
{
  "success": true,
  "data": [ /* array of bills */ ],
  "count": 5
}
```

#### POST `/api/bills`
Create a new bill (admin only).

### Complaints Endpoints

#### GET `/api/complaints`
Fetch complaints.

**Query Parameters**:
- `userId`: Filter by user
- `status`: Filter by status
- `assignedTo`: Filter by assigned officer

#### POST `/api/complaints`
Create a new complaint.

**Request**:
```json
{
  "userId": "citizen-1",
  "userName": "Rajesh Kumar",
  "department": "electricity",
  "serviceType": "power-outage",
  "description": "Power outage in my area",
  "priority": "high",
  "location": "123 Main Street",
  "documents": []
}
```

### Payments Endpoints

#### GET `/api/payments`
Fetch payment history.

**Query Parameters**:
- `userId`: User ID
- `status`: Filter by payment status

#### POST `/api/payments`
Process a payment.

**Request**:
```json
{
  "userId": "citizen-1",
  "userName": "Rajesh Kumar",
  "billId": "bill-e-001",
  "amount": 2450,
  "method": "upi",
  "department": "electricity",
  "metadata": {
    "upiId": "rajesh.kumar@upi"
  }
}
```

## Design System

### Color Palette

- **Primary**: Blue (oklch(0.45 0.18 255)) - Main brand color
- **Secondary**: Emerald (oklch(0.52 0.17 145)) - Accent color
- **Background**: White (light) / Dark Gray (dark)
- **Muted**: Gray tones for secondary information

### Typography

- **Font**: Geist (sans-serif)
- **Mono**: Geist Mono (monospace)
- **Headings**: Bold weights (600-700)
- **Body**: Regular (400-500)

### Components

All components follow ShadCN UI design patterns with Tailwind CSS utility classes.

## Key Features Explained

### 1. Role-Based Dashboards

#### Citizen Dashboard
- View all bills across departments
- Track payment history
- File and track complaints
- Download receipts
- Manage service requests

#### Officer Dashboard
- View assigned complaints
- Update complaint status
- Add remarks and notes
- Assign to teams
- View department performance

#### Admin Dashboard
- Comprehensive analytics
- System-wide statistics
- User management
- Audit logs
- System health monitor

### 2. Bill Management

Bills have statuses: `paid`, `pending`, `overdue`, `cancelled`

Mock data includes:
- Electricity bills (₹1200-₹4500)
- Gas bills (₹800-₹2500)
- Municipal bills (₹3000-₹15000)

### 3. Complaint Workflow

```
Submitted → In Progress → Assigned → Resolved
```

With priority levels: `low`, `medium`, `high`, `urgent`

Service types: `power-outage`, `gas-leakage`, `water-issue`, `garbage`, `streetlight`, `property-tax`, `other`

### 4. Payment Processing

Mock payment gateway simulation with:
- Transaction ID generation (TXN2026XXXX)
- Receipt number generation (CIVI-REC-XXXXX)
- Payment method selection (UPI, Debit Card, Net Banking)
- Success/failure states

## Security Considerations

### Implemented
- JWT token-based authentication
- HTTP-only secure cookies
- Input validation on all endpoints
- Role-based access control (RBAC)
- Activity logging for all actions

### For Production
- Implement proper OAuth2/OIDC
- Use HTTPS everywhere
- Add rate limiting on auth endpoints
- Implement CSRF protection
- Use proper encryption for sensitive data
- Connect to real Aadhaar verification service
- Implement 2FA
- Add anomaly detection
- Regular security audits

## Data Persistence

### Current (Mock)
All data is stored in-memory using mock-data.ts arrays. Data resets on server restart.

### For Production
Replace with:
- **MongoDB**: For flexible document storage
- **PostgreSQL**: For relational data with Prisma ORM
- **Redis**: For caching and sessions

Migration example for MongoDB:
```typescript
import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db('civi-one');
const bills = db.collection('bills');
```

## Performance Optimizations

- Mock API delays (500ms-1500ms) simulate real network latency
- Skeleton loading states
- Optimistic UI updates
- Framer Motion animations for smooth transitions
- Image optimization with Next.js Image component
- Code splitting with dynamic imports

## Accessibility

- WCAG 2.1 AA compliant
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- High contrast mode support
- Screen reader optimized

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Android)

## Deployment

### Vercel (Recommended)
```bash
# Push to GitHub
git push origin main

# Deploy from Vercel dashboard
# or use Vercel CLI
vercel deploy
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t civi-one .
docker run -p 3000:3000 civi-one
```

## Environment Variables

```env
# Authentication
JWT_SECRET=your-secret-key-for-jwt-tokens

# Node Environment
NODE_ENV=development

# Database (for production)
DATABASE_URL=your-database-url
MONGODB_URI=your-mongodb-connection-string

# Payment Gateway (for production)
RAZORPAY_KEY_ID=your-razorpay-key
RAZORPAY_KEY_SECRET=your-razorpay-secret

# Email Service (for production)
SENDGRID_API_KEY=your-sendgrid-key
SENDGRID_FROM_EMAIL=noreply@civi-one.gov.in

# SMS Service (for production)
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-token
```

## Future Enhancements

- [ ] Real Aadhaar eKYC integration
- [ ] Real payment gateway (Razorpay, PayU)
- [ ] SMS and Email notifications
- [ ] WhatsApp bot for status updates
- [ ] Mobile app (React Native)
- [ ] Kiosk UI for public terminals
- [ ] AI-powered complaint classification
- [ ] Predictive analytics
- [ ] Multi-language support
- [ ] Accessibility features (large text, screen reader)
- [ ] Real-time chat support
- [ ] Document management system

## Troubleshooting

### Login Not Working
1. Check if using correct demo email
2. Verify OTP is 123456
3. Clear localStorage and try again
4. Check browser console for errors

### Bills Not Loading
1. Ensure user is authenticated
2. Check if user ID is correct
3. Verify API endpoint is accessible
4. Check network tab in browser DevTools

### Payment Processing Stuck
1. Wait for mock delay (1500ms) to complete
2. Check if bill exists for selected billId
3. Verify payment amount is positive
4. Try different payment method

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Proprietary - CIVI-ONE Project

## Changelog

### v1.0.0 (2026-02-25)
- Initial release with core features
- Authentication system (OTP, QR, Aadhaar)
- Bill management and payments
- Complaint tracking
- Admin dashboard
- Mock data and API routes

---

**Built with ❤️ using Next.js, React, and TypeScript**
