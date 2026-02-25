import { NextRequest, NextResponse } from 'next/server';
import { mockPayments, mockBills } from '@/lib/mock-data';
import { generateTransactionId, generateReceiptNumber } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const userId = request.nextUrl.searchParams.get('userId');
    const status = request.nextUrl.searchParams.get('status');

    let payments = mockPayments;

    if (userId) {
      payments = payments.filter((payment) => payment.userId === userId);
    }

    if (status) {
      payments = payments.filter((payment) => payment.status === status);
    }

    // Sort by date descending
    payments = payments.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return NextResponse.json(
      {
        success: true,
        data: payments,
        count: payments.length,
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to fetch payments', message: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Simulate API delay + payment processing
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const body = await request.json();

    // Validate required fields
    const requiredFields = ['userId', 'userName', 'billId', 'amount', 'method', 'department'];
    const missing = requiredFields.filter((field) => !body[field]);

    if (missing.length > 0) {
      return NextResponse.json(
        { error: `Missing fields: ${missing.join(', ')}` },
        { status: 400 }
      );
    }

    // Verify bill exists
    const bill = mockBills.find((b) => b.id === body.billId);
    if (!bill) {
      return NextResponse.json(
        { error: 'Bill not found' },
        { status: 404 }
      );
    }

    // Create payment record
    const transactionId = generateTransactionId();
    const receiptNumber = generateReceiptNumber();

    const newPayment = {
      id: `payment-${Date.now()}`,
      transactionId,
      receiptNumber,
      userId: body.userId,
      userName: body.userName,
      billId: body.billId,
      amount: body.amount,
      method: body.method,
      status: 'success' as const,
      department: body.department,
      reference: bill.reference,
      createdAt: new Date().toISOString(),
      metadata: body.metadata || {},
    };

    mockPayments.push(newPayment);

    // Update bill status to paid
    bill.status = 'paid';
    bill.issuedDate = new Date().toISOString();

    return NextResponse.json(
      {
        success: true,
        message: 'Payment processed successfully',
        data: newPayment,
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Payment failed', message: error.message },
      { status: 500 }
    );
  }
}
