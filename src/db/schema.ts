import {
  pgTable,
  integer,
  boolean,
  varchar,
  serial,
} from "drizzle-orm/pg-core";

export const employeeTable = pgTable("employees", {
  id: serial().primaryKey(),
  name: varchar({ length: 255 }).notNull(),
  username: varchar({ length: 255 }).unique().notNull(),
  email: varchar({ length: 255 }).unique().notNull(),
  password: varchar({ length: 255 }).notNull(),
  age: integer().notNull(),
  city: varchar({ length: 255 }).notNull(),
  country: varchar({ length: 255 }).notNull(),
  isActive: boolean().notNull(),
});
