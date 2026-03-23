import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { submissionsTable } from "@workspace/db/schema";
import { eq, desc, like, or } from "drizzle-orm";

const router: IRouter = Router();

router.post("/", async (req, res) => {
  const {
    fullName,
    email,
    phone,
    businessName,
    businessType,
    businessDescription,
    services,
    features,
    budget,
    timeline,
    aiProposal,
  } = req.body as {
    fullName: string;
    email: string;
    phone?: string;
    businessName: string;
    businessType: string;
    businessDescription: string;
    services: string[];
    features?: string[];
    budget?: string;
    timeline?: string;
    aiProposal?: string;
  };

  if (!fullName || !email || !businessName || !businessType || !businessDescription || !services) {
    res.status(400).json({ error: "invalid_request", message: "Missing required fields" });
    return;
  }

  const [submission] = await db
    .insert(submissionsTable)
    .values({
      fullName,
      email,
      phone: phone ?? null,
      businessName,
      businessType,
      businessDescription,
      services,
      features: features ?? [],
      budget: budget ?? null,
      timeline: timeline ?? null,
      aiProposal: aiProposal ?? null,
      status: "new",
    })
    .returning();

  res.status(201).json(submission);
});

router.get("/", async (req, res) => {
  const { status, search } = req.query as {
    status?: "new" | "in_review" | "contacted" | "completed";
    search?: string;
  };

  let query = db.select().from(submissionsTable);

  const conditions = [];

  if (status) {
    conditions.push(eq(submissionsTable.status, status));
  }

  if (search) {
    conditions.push(
      or(
        like(submissionsTable.fullName, `%${search}%`),
        like(submissionsTable.businessName, `%${search}%`),
        like(submissionsTable.email, `%${search}%`)
      )
    );
  }

  const results = await db
    .select()
    .from(submissionsTable)
    .where(conditions.length > 0 ? conditions[0] : undefined)
    .orderBy(desc(submissionsTable.createdAt));

  res.json(results);
});

router.get("/:id", async (req, res) => {
  const id = parseInt(req.params.id ?? "0");

  if (isNaN(id)) {
    res.status(400).json({ error: "invalid_id", message: "Invalid submission ID" });
    return;
  }

  const [submission] = await db
    .select()
    .from(submissionsTable)
    .where(eq(submissionsTable.id, id));

  if (!submission) {
    res.status(404).json({ error: "not_found", message: "Submission not found" });
    return;
  }

  res.json(submission);
});

router.patch("/:id", async (req, res) => {
  const id = parseInt(req.params.id ?? "0");

  if (isNaN(id)) {
    res.status(400).json({ error: "invalid_id", message: "Invalid submission ID" });
    return;
  }

  const { status } = req.body as {
    status?: "new" | "in_review" | "contacted" | "completed";
  };

  if (!status) {
    res.status(400).json({ error: "invalid_request", message: "status is required" });
    return;
  }

  const [updated] = await db
    .update(submissionsTable)
    .set({ status, updatedAt: new Date() })
    .where(eq(submissionsTable.id, id))
    .returning();

  if (!updated) {
    res.status(404).json({ error: "not_found", message: "Submission not found" });
    return;
  }

  res.json(updated);
});

export default router;
