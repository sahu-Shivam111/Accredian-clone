import { Router, type IRouter } from "express";
import { sql } from "drizzle-orm";
import { db, leadsTable } from "@workspace/db";
import { GetStatsSummaryResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/stats/summary", async (_req, res): Promise<void> => {
  const [{ count }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(leadsTable);

  const baseLearners = 250000;
  const baseClients = 180;
  const baseProgramsDelivered = 420;
  const baseCountries = 24;
  const satisfaction = 4.8;

  const data = {
    learnersTrained: baseLearners + (count ?? 0) * 7,
    enterpriseClients: baseClients + Math.floor((count ?? 0) / 5),
    programsDelivered: baseProgramsDelivered + Math.floor((count ?? 0) / 3),
    satisfactionScore: satisfaction,
    countriesServed: baseCountries,
  };

  res.json(GetStatsSummaryResponse.parse(data));
});

export default router;
