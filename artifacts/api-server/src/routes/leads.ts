import { Router, type IRouter } from "express";
import { desc } from "drizzle-orm";
import { db, leadsTable } from "@workspace/db";
import { CreateLeadBody, ListLeadsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/leads", async (req, res): Promise<void> => {
  const rows = await db
    .select()
    .from(leadsTable)
    .orderBy(desc(leadsTable.createdAt))
    .limit(50);

  const data = rows.map((r) => ({
    id: r.id,
    fullName: r.fullName,
    workEmail: r.workEmail,
    company: r.company,
    phone: r.phone,
    teamSize: r.teamSize,
    interest: r.interest,
    message: r.message ?? undefined,
    createdAt: r.createdAt.toISOString(),
  }));

  res.json(ListLeadsResponse.parse(data));
});

router.post("/leads", async (req, res): Promise<void> => {
  const parsed = CreateLeadBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid lead body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [row] = await db
    .insert(leadsTable)
    .values({
      fullName: parsed.data.fullName,
      workEmail: parsed.data.workEmail,
      company: parsed.data.company,
      phone: parsed.data.phone,
      teamSize: parsed.data.teamSize,
      interest: parsed.data.interest,
      message: parsed.data.message ?? null,
    })
    .returning();

  if (!row) {
    res.status(500).json({ error: "Failed to create lead" });
    return;
  }

  req.log.info({ leadId: row.id, company: row.company }, "Lead captured");

  res.status(201).json({
    id: row.id,
    fullName: row.fullName,
    workEmail: row.workEmail,
    company: row.company,
    phone: row.phone,
    teamSize: row.teamSize,
    interest: row.interest,
    message: row.message ?? undefined,
    createdAt: row.createdAt.toISOString(),
  });
});

export default router;
