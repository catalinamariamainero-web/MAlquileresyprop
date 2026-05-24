import { Router } from "express";
import { db, bookedDatesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router = Router();

router.get("/booked-dates/:propertyId", async (req, res) => {
  const { propertyId } = req.params;
  const rows = await db
    .select()
    .from(bookedDatesTable)
    .where(eq(bookedDatesTable.propertyId, propertyId));
  res.json({ dates: rows.map((r) => r.date) });
});

router.post("/admin/booked-dates/:propertyId/toggle", async (req, res) => {
  const { propertyId } = req.params;
  const { date, password } = req.body as { date?: string; password?: string };

  if (!password || password !== process.env.ADMIN_PASSWORD) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    res.status(400).json({ error: "Invalid date format. Use YYYY-MM-DD." });
    return;
  }

  const existing = await db
    .select()
    .from(bookedDatesTable)
    .where(and(eq(bookedDatesTable.propertyId, propertyId), eq(bookedDatesTable.date, date)));

  if (existing.length > 0) {
    await db
      .delete(bookedDatesTable)
      .where(and(eq(bookedDatesTable.propertyId, propertyId), eq(bookedDatesTable.date, date)));
  } else {
    await db.insert(bookedDatesTable).values({ propertyId, date });
  }

  const updated = await db
    .select()
    .from(bookedDatesTable)
    .where(eq(bookedDatesTable.propertyId, propertyId));

  res.json({ dates: updated.map((r) => r.date) });
});

export default router;
