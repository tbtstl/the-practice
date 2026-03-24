import { index, pgEnum, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core"

export const applicationStatusEnum = pgEnum("application_status", [
  "OPEN",
  "ACCEPTED",
  "REJECTED",
])

export const introStatusEnum = pgEnum("intro_status", [
  "OPEN",
  "ACCEPTED",
  "REJECTED",
])

export const applications = pgTable(
  "applications",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    context: text("context").notNull(),
    status: applicationStatusEnum("status").default("OPEN").notNull(),
    status_updated_at: timestamp("status_updated_at"),
    created_at: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("applications_email_idx").on(t.email)]
)

export const intros = pgTable(
  "intros",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    company: text("company"),
    context: text("context").notNull(),
    status: introStatusEnum("status").default("OPEN").notNull(),
    status_updated_at: timestamp("status_updated_at"),
    created_at: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("intros_email_idx").on(t.email)]
)
