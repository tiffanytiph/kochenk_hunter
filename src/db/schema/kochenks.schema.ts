import { relations } from "drizzle-orm";
import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { timestampColumns } from "./helper.schema";
import { usersTable } from "./users.schema";

export const kochenksTable = sqliteTable("kochenks", {
   id: int().primaryKey({ autoIncrement: true }),
   userId: int("user_id")
    .notNull()
    .references(() => usersTable.id),
   name: text().notNull(),
   imageUrl: text(),
   soundUrl: text(),
   ...timestampColumns,
});

export const kochenksRelations = relations(kochenksTable, ({ one }) => ({
   users: one(usersTable)
}));