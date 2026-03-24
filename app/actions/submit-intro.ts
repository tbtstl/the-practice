"use server"

import { eq } from "drizzle-orm"
import { z } from "zod"
import { db } from "@/src/db"
import { intros } from "@/src/db/schema"

const introSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  email: z.string().email("Valid email required").max(255),
  company: z.string().max(255).optional(),
  context: z.string().min(1, "Required"),
})

export type IntroState = {
  success: boolean
  duplicate?: boolean
  serverError?: boolean
  errors?: {
    name?: string[]
    email?: string[]
    company?: string[]
    context?: string[]
  }
}

export async function submitIntro(
  _prev: IntroState,
  formData: FormData
): Promise<IntroState> {
  const rawCompany = formData.get("company")

  const parsed = introSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    company: rawCompany && rawCompany !== "" ? rawCompany : undefined,
    context: formData.get("context"),
  })

  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors }
  }

  try {
    const existing = await db
      .select({ id: intros.id })
      .from(intros)
      .where(eq(intros.email, parsed.data.email))
      .limit(1)

    if (existing.length > 0) {
      return { success: false, duplicate: true }
    }

    await db.insert(intros).values({
      name: parsed.data.name,
      email: parsed.data.email,
      company: parsed.data.company ?? null,
      context: parsed.data.context,
    })

    return { success: true }
  } catch {
    return { success: false, serverError: true }
  }
}
