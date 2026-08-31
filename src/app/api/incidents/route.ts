import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { getIncidents, type IncidentStatus, type IncidentSeverity } from "@/lib/mock-data";

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const status = (searchParams.get("status") as IncidentStatus) || undefined;
  const severity = (searchParams.get("severity") as IncidentSeverity) || undefined;
  const page = parseInt(searchParams.get("page") ?? "1", 10) || 1;
  const limit = parseInt(searchParams.get("limit") ?? "10", 10) || 10;

  const result = getIncidents({ status, severity, page, limit });
  return NextResponse.json(result);
}
