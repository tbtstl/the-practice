"use client"

import { useActionState } from "react"
import { submitIntro, type IntroState } from "./actions/submit-intro"

const initialState: IntroState = { success: false }

const fieldClass =
  "w-full border border-black rounded-none px-4 py-3 text-base font-sans bg-white outline-none focus:outline-2 focus:outline-stone focus:outline-offset-[2px] disabled:opacity-60"

const labelClass = "block text-[13px] font-medium tracking-[0.04em] uppercase mb-2"

const errorClass = "text-[13px] text-black mt-1 block"

export default function CompanyForm() {
  const [state, formAction, isPending] = useActionState(submitIntro, initialState)

  if (state.success) {
    return (
      <p className="text-base leading-relaxed">
        Introduction request received. Expect contact when a match exists.
      </p>
    )
  }

  return (
    <form action={formAction} className="flex flex-col gap-6" noValidate>
      {state.serverError && (
        <p className="text-[13px] text-black" role="alert">
          Something went wrong. Please try again.
        </p>
      )}
      {state.duplicate && (
        <p className="text-[13px] text-black" role="alert">
          Already on the list.
        </p>
      )}

      <div>
        <label htmlFor="co-name" className={labelClass}>
          Name
        </label>
        <input
          id="co-name"
          name="name"
          type="text"
          autoComplete="name"
          disabled={isPending}
          aria-describedby={state.errors?.name ? "co-name-error" : undefined}
          className={fieldClass}
        />
        {state.errors?.name && (
          <span id="co-name-error" className={errorClass} role="alert">
            {state.errors.name[0]}
          </span>
        )}
      </div>

      <div>
        <label htmlFor="co-email" className={labelClass}>
          Email
        </label>
        <input
          id="co-email"
          name="email"
          type="email"
          autoComplete="email"
          disabled={isPending}
          aria-describedby={state.errors?.email ? "co-email-error" : undefined}
          className={fieldClass}
        />
        {state.errors?.email && (
          <span id="co-email-error" className={errorClass} role="alert">
            {state.errors.email[0]}
          </span>
        )}
      </div>

      <div>
        <label htmlFor="co-company" className={labelClass}>
          Company <span className="normal-case font-normal tracking-normal">(optional)</span>
        </label>
        <input
          id="co-company"
          name="company"
          type="text"
          autoComplete="organization"
          disabled={isPending}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="co-context" className={labelClass}>
          What do you need?
        </label>
        <textarea
          id="co-context"
          name="context"
          rows={8}
          disabled={isPending}
          aria-describedby={state.errors?.context ? "co-context-error" : undefined}
          className={`${fieldClass} resize-vertical min-h-[200px]`}
        />
        {state.errors?.context && (
          <span id="co-context-error" className={errorClass} role="alert">
            {state.errors.context[0]}
          </span>
        )}
      </div>

      <div>
        <button
          type="submit"
          disabled={isPending}
          className="bg-stone text-black text-sm font-medium tracking-[0.06em] font-sans px-8 py-3 border-none cursor-pointer hover:bg-stone-dark focus:outline-2 focus:outline-stone focus:outline-offset-[2px] disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isPending ? "Sending..." : "Request an introduction"}
        </button>
      </div>
    </form>
  )
}
