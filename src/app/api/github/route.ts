import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getServerSession(authOptions) as any;
  if (!session?.accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const since = new Date();
  since.setDate(since.getDate() - 30);

  const headers = {
    Authorization: `Bearer ${session.accessToken}`,
    Accept: "application/vnd.github.v3+json",
  };

  // Get user info
  const userRes = await fetch("https://api.github.com/user", { headers });
  const user = await userRes.json();

  // Get recent events (commits, PRs)
  const eventsRes = await fetch(
    `https://api.github.com/users/${user.login}/events?per_page=100`,
    { headers }
  );
  const events = await eventsRes.json();

  // Count commits per day
  const commitsByDay: Record<string, number> = {};
  let totalCommits = 0;

  if (Array.isArray(events)) {
    for (const event of events) {
      if (event.type === "PushEvent") {
        const day = event.created_at.slice(0, 10);
        const count = event.payload?.commits?.length || 0;
        commitsByDay[day] = (commitsByDay[day] || 0) + count;
        totalCommits += count;
      }
    }
  }

  // Calculate streak
  const today = new Date().toISOString().slice(0, 10);
  let streak = 0;
  let d = new Date();
  while (true) {
    const key = d.toISOString().slice(0, 10);
    if (commitsByDay[key] || (key === today && commitsByDay[key] === undefined && streak === 0)) {
      if (commitsByDay[key]) streak++;
      else break;
    } else break;
    d.setDate(d.getDate() - 1);
    if (streak > 365) break;
  }

  return NextResponse.json({
    login: user.login,
    avatar: user.avatar_url,
    totalCommits,
    streak,
    commitsByDay,
    activeDays: Object.keys(commitsByDay).length,
  });
}
