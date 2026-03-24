"use server"

import { eq } from "drizzle-orm"
import { z } from "zod"
import { db } from "@/src/db"
import { applications } from "@/src/db/schema"

const applicationSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  email: z.string().email("Valid email required").max(255),
  context: z.string().min(1, "Required"),
})

export type ApplicationState = {
  success: boolean
  duplicate?: boolean
  serverError?: boolean
  errors?: {
    name?: string[]
    email?: string[]
    context?: string[]
  }
}

export async function submitApplication(
  _prev: ApplicationState,
  formData: FormData
): Promise<ApplicationState> {
  const parsed = applicationSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    context: formData.get("context"),
  })

  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors }
  }

  try {
    const existing = await db
      .select({ id: applications.id })
      .from(applications)
      .where(eq(applications.email, parsed.data.email))
      .limit(1)

    if (existing.length > 0) {
      return { success: false, duplicate: true }
    }

    await db.insert(applications).values({
      name: parsed.data.name,
      email: parsed.data.email,
      context: parsed.data.context,
    })

    return { success: true }
  } catch {
    return { success: false, serverError: true }
  }
}
