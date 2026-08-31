import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { compareSync, hashSync } from "bcryptjs";
import { authOptions } from "@/auth";
import { getUserById, updateUserPassword } from "@/lib/mock-data";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const userId = (session.user as { id?: string }).id;
  const user = userId ? getUserById(userId) : undefined;

  if (!user) {
    return NextResponse.json({ message: "User not found" }, { status: 404 });
  }

  return NextResponse.json({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  });
}

export async function PUT(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  let body: { userId?: string; currentPassword?: string; newPassword?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid request body." },
      { status: 400 },
    );
  }

  const { userId, currentPassword, newPassword } = body;

  if (!userId || !currentPassword || !newPassword) {
    return NextResponse.json(
      { message: "userId, currentPassword, and newPassword are required." },
      { status: 400 },
    );
  }

  if (typeof newPassword !== "string" || newPassword.length < 6) {
    return NextResponse.json(
      { message: "New password must be at least 6 characters." },
      { status: 400 },
    );
  }

  // Verify the requesting user is the same as the target user
  const sessionUserId = (session.user as { id?: string }).id;
  if (sessionUserId !== userId) {
    return NextResponse.json(
      { message: "You can only change your own password." },
      { status: 403 },
    );
  }

  const user = getUserById(userId);
  if (!user) {
    return NextResponse.json({ message: "User not found." }, { status: 404 });
  }

  const valid = compareSync(currentPassword, user.passwordHash);
  if (!valid) {
    return NextResponse.json(
      { message: "Current password is incorrect." },
      { status: 400 },
    );
  }

  const newHash = hashSync(newPassword, 10);
  updateUserPassword(userId, newHash);

  return NextResponse.json({ message: "Password updated successfully." });
}
