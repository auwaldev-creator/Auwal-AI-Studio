import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { submissionsTable } from "@workspace/db/schema";
import { eq, count, gte, sql } from "drizzle-orm";
import { logger } from "../../lib/logger.js";

const router: IRouter = Router();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "auwal-admin-2026";
const ADMIN_TOKEN = `admin-${Buffer.from(ADMIN_PASSWORD).toString("base64")}`;

router.post("/login", (req, res) => {
  const { password } = req.body as { password?: string };

  if (!password || password !== ADMIN_PASSWORD) {
    res.status(401).json({ error: "unauthorized", message: "Invalid password" });
    return;
  }

  res.json({ success: true, token: ADMIN_TOKEN });
});

router.get("/stats", async (req, res) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.replace("Bearer ", "");

  if (token !== ADMIN_TOKEN) {
    res.status(401).json({ error: "unauthorized", message: "Invalid or missing token" });
    return;
  }

  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

  const [totalResult] = await db.select({ count: count() }).from(submissionsTable);
  const [thisWeekResult] = await db
    .select({ count: count() })
    .from(submissionsTable)
    .where(gte(submissionsTable.createdAt, oneWeekAgo));

  const [pendingResult] = await db
    .select({ count: count() })
    .from(submissionsTable)
    .where(eq(submissionsTable.status, "new"));

  const [completedResult] = await db
    .select({ count: count() })
    .from(submissionsTable)
    .where(eq(submissionsTable.status, "completed"));

  const byTypeRaw = await db
    .select({
      label: submissionsTable.businessType,
      count: count(),
    })
    .from(submissionsTable)
    .groupBy(submissionsTable.businessType);

  const byBudgetRaw = await db
    .select({
      label: submissionsTable.budget,
      count: count(),
    })
    .from(submissionsTable)
    .groupBy(submissionsTable.budget);

  const recentActivity = await db
    .select()
    .from(submissionsTable)
    .orderBy(sql`${submissionsTable.createdAt} DESC`)
    .limit(5);

  logger.info("Admin stats fetched");

  res.json({
    total: totalResult?.count ?? 0,
    thisWeek: thisWeekResult?.count ?? 0,
    pending: pendingResult?.count ?? 0,
    completed: completedResult?.count ?? 0,
    byType: byTypeRaw.map((r) => ({ label: r.label ?? "Unknown", count: r.count })),
    byBudget: byBudgetRaw
      .filter((r) => r.label)
      .map((r) => ({ label: r.label!, count: r.count })),
    recentActivity,
  });
});

export default router;
