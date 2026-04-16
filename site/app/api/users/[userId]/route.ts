import { NextResponse } from "next/server";

// Cache GET user 60 giây
export const revalidate = 60;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ userId: string }> }
) {
  const { userId } = await params;
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`,
    { next: { revalidate: 60 } }
  );
  if (!res.ok) {
    return NextResponse.json(
      { error: "User not found" },
      { status: 404 }
    );
  }
  const data = await res.json();
  if (!data?.id) {
    return NextResponse.json(
      { error: "User not found" },
      { status: 404 }
    );
  }
  return NextResponse.json(data);
}

export async function PUT(request: Request, { params }: { params: Promise<{ userId: string }> }) {
  const { userId } = await params;
  const body = await request.json();
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`,
    {
      method: "PUT",
      body: JSON.stringify(body),
    }
  );
  if (!res.ok) {
    return NextResponse.json(
      { error: "Failed to update user" },
      { status: res.status }
    );
  }
  const data = await res.json();
  if (!data?.id) {
    return NextResponse.json(
      { error: "User not found" },
      { status: 404 }
    );
  }
  return NextResponse.json(data);
}

export async function DELETE(request: Request, { params }: { params: Promise<{ userId: string }> }) {
  const { userId } = await params;
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`,
    {
      method: "DELETE",
    }
  );
  if (!res.ok) {
    return NextResponse.json(
      { error: "Failed to delete user" },
      { status: res.status }
    );
  }
  return NextResponse.json({ message: "User deleted successfully" });
}