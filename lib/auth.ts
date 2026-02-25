import { jwtVerify, SignJWT } from 'jose';
import { User, AuthSession } from './types';

const SECRET_KEY = new TextEncoder().encode(
  process.env.JWT_SECRET || 'civi-one-super-secret-key-change-in-production',
);

// Token generation
export async function generateToken(user: User): Promise<string> {
  const token = await new SignJWT({
    userId: user.id,
    role: user.role,
    email: user.email,
    name: user.name,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(SECRET_KEY);

  return token;
}

// Token verification
export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, SECRET_KEY);
    return payload;
  } catch (error) {
    return null;
  }
}

// Session creation
export async function createSession(user: User): Promise<AuthSession> {
  const token = await generateToken(user);
  const expiresAt = Date.now() + 24 * 60 * 60 * 1000; // 24 hours

  return {
    token,
    user,
    expiresAt,
  };
}

// OTP verification (simulated)
export function verifyOTP(otp: string): boolean {
  // Mock OTP: 123456
  return otp === '123456';
}

// Aadhaar verification (simulated)
export function verifyAadhaar(aadhaar: string): boolean {
  // Simple validation - Aadhaar format check (12 digits with dashes)
  const aadhaarRegex = /^\d{4}-\d{4}-\d{4}$/;
  return aadhaarRegex.test(aadhaar);
}

// Generate mock verification code
export function generateVerificationCode(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

// Generate transaction ID
export function generateTransactionId(): string {
  const year = new Date().getFullYear();
  const randomNum = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, '0');
  return `TXN${year}${randomNum}`;
}

// Generate receipt number
export function generateReceiptNumber(): string {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, '0');
  return `CIVI-REC-${timestamp}${random}`;
}

// Generate complaint reference number
export function generateComplaintReference(): string {
  const timestamp = Date.now().toString().slice(-4);
  const random = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, '0');
  return `CIVI-REQ-${random}`;
}

// Mock hash password (for simulation - not for production)
export function hashPasswordMock(password: string): string {
  // Simple mock - never use in production
  return Buffer.from(password).toString('base64');
}

// Mock verify password
export function verifyPasswordMock(password: string, hash: string): boolean {
  return Buffer.from(password).toString('base64') === hash;
}

// Get user from cookie
export async function getUserFromCookie(cookieValue: string): Promise<User | null> {
  try {
    const payload = await verifyToken(cookieValue);
    if (!payload) return null;

    // This would normally fetch from database
    // For now, we're using mock data retrieval
    return {
      id: payload.userId as string,
      name: payload.name as string,
      email: payload.email as string,
      role: payload.role as any,
      aadhaar: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      createdAt: '',
      lastLogin: '',
    };
  } catch (error) {
    return null;
  }
}
