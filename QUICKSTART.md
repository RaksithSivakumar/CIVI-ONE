# CIVI-ONE - Quick Start Guide

## 5-Minute Setup

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Set Environment Variables
```bash
cp .env.example .env.local
```

The default JWT_SECRET is already configured. No additional setup required for demo.

### 3. Start Development Server
```bash
pnpm dev
```

### 4. Open in Browser
```
http://localhost:3000
```

You'll be automatically redirected to the authentication page.

---

## Demo Login Methods

### Method 1: OTP Login (Fastest)
1. Click "OTP Login"
2. Enter any email from the demo list
3. Enter OTP: **123456**
4. Select your role
5. Login complete!

### Method 2: Role Selection + Aadhaar
1. Click "Select Role" card
2. Choose your role (Citizen, Officer, or Admin)
3. Enter Aadhaar: **1234-5678-9012** (or any XXXX-XXXX-XXXX format)
4. Enter password: **password123** or **123456**
5. Login complete!

### Method 3: QR Code (Simulated)
1. Click "Open QR Scanner"
2. Click "Simulate QR Scan"
3. Confirm the scanned user details
4. Login complete!

---

## Demo Accounts

### Citizen
- **Email**: citizen-1@email.com
- **Role**: citizen
- **Aadhaar**: 1234-5678-9012
- **Password**: password123

### Officer (Electricity)
- **Email**: suresh.officer@electricity.gov.in
- **Role**: officer
- **Department**: electricity
- **Aadhaar**: 2234-5678-9012
- **Password**: password123

### Admin
- **Email**: admin@civi-one.gov.in
- **Role**: admin
- **Aadhaar**: 9999-9999-9999
- **Password**: password123

---

## What You Can Do in Each Role

### As a Citizen
- View bills for Electricity, Gas, and Municipal services
- Pay bills using mock payment gateway
- File and track complaints
- View payment history
- Download receipts (mock)

### As an Officer
- View assigned complaints
- Update complaint status
- Add remarks and notes
- Manage service requests

### As an Admin
- View system-wide analytics
- Manage users
- Monitor payments
- Track all complaints
- View system health metrics

---

## Key Features to Explore

### 1. Authentication
- Try all 3 login methods
- Experience OTP flow
- Test Aadhaar verification (mock)
- See JWT token-based session handling

### 2. Citizen Dashboard
- Navigate to Electricity/Gas/Municipal tabs
- View multiple bills
- Click "Pay Now" to try the payment modal
- File a new complaint via "New Request"
- Track complaint status in real-time

### 3. Billing System
- Each department has realistic mock bills
- Bills show consumption, rates, and amounts
- Multiple status options (Paid, Pending, Overdue)
- Click any bill to see detailed information

### 4. Complaint Management
- File complaints with priority levels
- Track status changes via timeline
- View all complaints with filters
- See complaint references (CIVI-REQ-XXXX)

### 5. Payment Processing
- Select payment method (UPI, Debit Card, Net Banking)
- See simulated payment processing (1.5s delay)
- Receive transaction and receipt IDs
- View payment history

### 6. Admin Analytics
- View system statistics
- See data visualizations
- Monitor distribution of users by role
- Track complaint status breakdown

---

## Mock Data

The app includes pre-loaded mock data:

- **20+ Citizens** with bills and complaints
- **5 Officers** assigned to departments
- **1 Admin** with system access
- **50+ Bills** across all departments
- **10+ Complaints** with timelines
- **5+ Payment records**

All data is stored in-memory and resets when the server restarts.

---

## API Testing

All API endpoints include 500ms-1500ms delays to simulate real network latency.

### Test Endpoints

```bash
# Get all bills for a user
curl http://localhost:3000/api/bills?userId=citizen-1

# Get complaints
curl http://localhost:3000/api/complaints?userId=citizen-1

# Get payment history
curl http://localhost:3000/api/payments?userId=citizen-1

# Verify OTP
curl -X POST http://localhost:3000/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"otp":"123456"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"citizen-1@email.com","role":"citizen"}'
```

---

## Customization

### Change Color Scheme

Edit `/app/globals.css` to modify the Blue+Emerald palette:

```css
:root {
  --primary: oklch(0.45 0.18 255);     /* Primary blue */
  --secondary: oklch(0.52 0.17 145);   /* Secondary emerald */
  /* ... other colors ... */
}
```

### Add More Mock Data

Edit `/lib/mock-data.ts` to add users, bills, or complaints.

### Modify Authentication

- OTP verification: `/lib/auth.ts` - Change `verifyOTP()` function
- Aadhaar validation: Update `verifyAadhaar()` regex pattern
- JWT expiration: Modify `createSession()` expiration time

---

## Troubleshooting

### Black screen on load
- Clear browser cache: `Cmd+Shift+Delete` (Mac) or `Ctrl+Shift+Delete` (Windows)
- Restart dev server: `Ctrl+C` and `pnpm dev`

### Login fails
- Verify email matches demo account list
- Use OTP: `123456`
- Check browser console for error messages

### Bills/Complaints not loading
- Ensure you're logged in as citizen
- Check that user ID is correct
- Try refreshing the page

### Payment processing stuck
- The mock delay is 1.5 seconds - wait for it to complete
- Check browser DevTools Network tab
- Try a different payment method

---

## Keyboard Shortcuts

- `Tab` - Navigate between form fields
- `Enter` - Submit forms
- `Escape` - Close modals (when implemented)

---

## Next Steps

1. **Explore the Dashboard**
   - View all three department sections
   - Try filing a complaint
   - Test the payment flow

2. **Switch Roles**
   - Logout and login as Officer
   - View assigned complaints
   - Logout and login as Admin to see analytics

3. **Test Flows**
   - Complete a payment transaction
   - File a complaint and track status
   - Download a receipt

4. **Review Code**
   - Check `/app/api` for API implementations
   - Review `/components` for UI patterns
   - Study `/lib` for business logic

---

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

---

## Performance Notes

- First load: ~2-3 seconds
- Page navigation: <500ms
- API calls: 500ms-1500ms (simulated delay)
- Animations: Smooth 60fps transitions

---

## Need Help?

- Check `README.md` for detailed documentation
- Review API docs in `README.md` API section
- Check console for error messages: `F12` → Console tab
- Review component implementations in `/components`

---

## What's Next After Demo

To convert this to production:

1. Replace mock data with real database
2. Integrate real payment gateway (Razorpay, PayU)
3. Connect to real Aadhaar eKYC service
4. Add email/SMS notifications
5. Implement real file storage
6. Add more comprehensive error handling
7. Deploy to Vercel or your hosting

---

**Enjoy exploring CIVI-ONE!**

For full documentation, see `README.md`
