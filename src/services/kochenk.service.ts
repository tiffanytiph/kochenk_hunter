import { db } from "@/db";
import { kochenksTable, usersTable } from "@/db/schema";
import { Kochenk } from "@/interfaces/kochenk.interface";
import { createKochenkRequestSchema } from "@/validation/kochenk.validation";
import { sql } from "drizzle-orm";
import { z } from "zod";

export class KochenkService {
   public static async createKochenk(
      data: z.infer<typeof createKochenkRequestSchema>["body"],
   ): Promise<void> {
      await db.insert(kochenksTable).values(data);
   }

   public static async getKochenks(): Promise<Kochenk[]> {
      return await db.select().from(kochenksTable);
   }

   public static async getKochenkById(kochenkId: number): Promise<Kochenk | null> {
      const rows = await db
         .select()
         .from(kochenksTable)
         .where(sql`${kochenksTable.id} = ${kochenkId}`)
         .limit(1);
      return rows[0] ?? null;
   }
}
