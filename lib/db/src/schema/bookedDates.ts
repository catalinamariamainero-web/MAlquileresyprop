import { pgTable, serial, text, timestamp, unique } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const bookedDatesTable = pgTable(
  "booked_dates",
  {
    id: serial("id").primaryKey(),
    propertyId: text("property_id").notNull(),
    date: text("date").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [unique().on(t.propertyId, t.date)],
);

export const insertBookedDateSchema = createInsertSchema(bookedDatesTable).omit({
  id: true,
  createdAt: true,
});
export type InsertBookedDate = z.infer<typeof insertBookedDateSchema>;
export type BookedDate = typeof bookedDatesTable.$inferSelect;
