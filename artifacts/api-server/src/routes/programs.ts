import { Router, type IRouter } from "express";
import { db, programsTable } from "@workspace/db";
import { ListProgramsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/programs", async (_req, res): Promise<void> => {
  const rows = await db.select().from(programsTable).orderBy(programsTable.id);
  res.json(ListProgramsResponse.parse(rows));
});

export default router;
