import { kochenksTable } from "@/db/schema";
import { InferSelectModel } from "drizzle-orm";

export type Kochenk = InferSelectModel<typeof kochenksTable>;
