import { NextRequest, NextResponse } from 'next/server';
import { verifyOTP } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const { otp } = await request.json();

    if (!otp) {
      return NextResponse.json(
        { error: 'OTP is required' },
        { status: 400 }
      );
    }

    // Verify OTP (mock OTP: 123456)
    const isValid = verifyOTP(otp);

    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid OTP' },
        { status: 401 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'OTP verified successfully',
        verified: true,
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: 'OTP verification failed', message: error.message },
      { status: 500 }
    );
  }
}
