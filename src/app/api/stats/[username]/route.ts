import { NextResponse } from "next/server";
import { getStats } from "@/lib/stats-service";

export const runtime = "nodejs";

export async function GET(
  req: Request,
  { params }: { params: { username: string } }
) {
  const login = params.username;
  try {
    const stats = await getStats(login);
    return NextResponse.json(stats);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: `Failed to load stats for "${login}": ${message}` },
      { status: 502 }
    );
  }
}
