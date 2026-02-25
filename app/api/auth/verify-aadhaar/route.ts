import { NextRequest, NextResponse } from 'next/server';
import { verifyAadhaar } from '@/lib/auth';
import { mockUsers } from '@/lib/mock-data';

export async function POST(request: NextRequest) {
  try {
    // Simulate API delay (KYC verification)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const { aadhaar } = await request.json();

    if (!aadhaar) {
      return NextResponse.json(
        { error: 'Aadhaar number is required' },
        { status: 400 }
      );
    }

    // Validate Aadhaar format
    const isValid = verifyAadhaar(aadhaar);

    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid Aadhaar format. Use format: XXXX-XXXX-XXXX' },
        { status: 400 }
      );
    }

    // Check if Aadhaar exists in mock data
    const userExists = mockUsers.some((u) => u.aadhaar === aadhaar);

    if (!userExists) {
      // For demo, we'll allow new registration with any valid Aadhaar
      return NextResponse.json(
        {
          success: true,
          message: 'Aadhaar verified successfully',
          verified: true,
          isNewUser: true,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Aadhaar verified successfully',
        verified: true,
        isNewUser: false,
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Aadhaar verification failed', message: error.message },
      { status: 500 }
    );
  }
}
