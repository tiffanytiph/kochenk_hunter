import { kochenksTable } from "@/db/schema";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { baseRequestSchema } from "./request.validation";

export const createKochenkRequestSchema = baseRequestSchema.extend({
   body: createInsertSchema(kochenksTable),
});

export const getKochenkByIdRequestSchema = baseRequestSchema.extend({
   params: z.object({ kochenkId: z.coerce.number() }),
});
