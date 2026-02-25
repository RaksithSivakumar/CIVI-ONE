import { NextRequest, NextResponse } from 'next/server';
import { mockBills } from '@/lib/mock-data';

export async function GET(request: NextRequest) {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const userId = request.nextUrl.searchParams.get('userId');
    const billType = request.nextUrl.searchParams.get('type');

    let bills = mockBills;

    if (userId) {
      bills = bills.filter((bill) => bill.userId === userId);
    }

    if (billType) {
      bills = bills.filter((bill) => bill.type === billType);
    }

    return NextResponse.json(
      {
        success: true,
        data: bills,
        count: bills.length,
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to fetch bills', message: error.message },
      { status: 500 }
    );
  }
}
