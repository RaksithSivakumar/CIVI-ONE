import { NextRequest, NextResponse } from 'next/server';
import { mockUsers } from '@/lib/mock-data';

export async function GET(request: NextRequest) {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const role = request.nextUrl.searchParams.get('role');
    const department = request.nextUrl.searchParams.get('department');

    let users = mockUsers;

    // Filter by role
    if (role) {
      users = users.filter((user) => user.role === role);
    }

    // Filter by department (for officers)
    if (department) {
      users = users.filter((user) => user.department === department);
    }

    // Remove sensitive information
    const sanitized = users.map(({ ...user }) => user);

    return NextResponse.json(
      {
        success: true,
        data: sanitized,
        count: sanitized.length,
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to fetch users', message: error.message },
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
    const requiredFields = ['name', 'email', 'phone', 'aadhaar', 'role'];
    const missing = requiredFields.filter((field) => !body[field]);

    if (missing.length > 0) {
      return NextResponse.json(
        { error: `Missing fields: ${missing.join(', ')}` },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingUser = mockUsers.find((u) => u.email === body.email);
    if (existingUser) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 400 }
      );
    }

    // Create new user
    const newUser = {
      id: `user-${Date.now()}`,
      name: body.name,
      email: body.email,
      phone: body.phone,
      aadhaar: body.aadhaar,
      role: body.role,
      address: body.address || '',
      city: body.city || '',
      state: body.state || '',
      pincode: body.pincode || '',
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
    };

    mockUsers.push(newUser);

    return NextResponse.json(
      {
        success: true,
        message: 'User created successfully',
        data: newUser,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to create user', message: error.message },
      { status: 500 }
    );
  }
}
