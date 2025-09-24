import { relations } from "drizzle-orm";
import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { timestampColumns } from "./helper.schema";
import { kochenksTable } from "./kochenks.schema";

export const usersTable = sqliteTable("users", {
   id: int().primaryKey({ autoIncrement: true }),
   name: text().notNull(),
   ...timestampColumns,
});

export const usersRelations = relations(usersTable, ({ many }) => ({
   kochenks: many(kochenksTable),
}));