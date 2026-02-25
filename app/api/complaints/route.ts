import { NextRequest, NextResponse } from 'next/server';
import { mockComplaints } from '@/lib/mock-data';
import { generateComplaintReference } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const userId = request.nextUrl.searchParams.get('userId');
    const status = request.nextUrl.searchParams.get('status');
    const assignedTo = request.nextUrl.searchParams.get('assignedTo');

    let complaints = mockComplaints;

    if (userId) {
      complaints = complaints.filter((complaint) => complaint.userId === userId);
    }

    if (status) {
      complaints = complaints.filter((complaint) => complaint.status === status);
    }

    if (assignedTo) {
      complaints = complaints.filter((complaint) => complaint.assignedTo === assignedTo);
    }

    // Sort by date descending
    complaints = complaints.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return NextResponse.json(
      {
        success: true,
        data: complaints,
        count: complaints.length,
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to fetch complaints', message: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const body = await request.json();

    // Validate required fields
    const requiredFields = ['userId', 'userName', 'department', 'serviceType', 'description'];
    const missing = requiredFields.filter((field) => !body[field]);

    if (missing.length > 0) {
      return NextResponse.json(
        { error: `Missing fields: ${missing.join(', ')}` },
        { status: 400 }
      );
    }

    // Create new complaint
    const newComplaint = {
      id: `complaint-${Date.now()}`,
      referenceNumber: generateComplaintReference(),
      userId: body.userId,
      userName: body.userName,
      department: body.department,
      serviceType: body.serviceType,
      description: body.description,
      priority: body.priority || 'medium',
      status: 'submitted' as const,
      location: body.location || '',
      documents: body.documents || [],
      assignedTo: undefined,
      remarks: ['Complaint received'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      timeline: [
        {
          status: 'submitted' as const,
          timestamp: new Date().toISOString(),
          note: 'Complaint received',
        },
      ],
    };

    mockComplaints.push(newComplaint);

    return NextResponse.json(
      {
        success: true,
        message: 'Complaint created successfully',
        data: newComplaint,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to create complaint', message: error.message },
      { status: 500 }
    );
  }
}
