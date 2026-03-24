"use client"

import { useActionState } from "react"
import { submitApplication, type ApplicationState } from "./actions/submit-application"

const initialState: ApplicationState = { success: false }

const fieldClass =
  "w-full border border-black rounded-none px-4 py-3 text-base font-sans bg-white outline-none focus:outline-2 focus:outline-stone focus:outline-offset-[2px] disabled:opacity-60"

const labelClass = "block text-[13px] font-medium tracking-[0.04em] uppercase mb-2"

const errorClass = "text-[13px] text-black mt-1 block"

export default function ICForm() {
  const [state, formAction, isPending] = useActionState(submitApplication, initialState)

  if (state.success) {
    return (
      <p className="text-base leading-relaxed">
        Application received. Representation is offered selectively — those selected will hear from us directly.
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
        <label htmlFor="ic-name" className={labelClass}>
          Name
        </label>
        <input
          id="ic-name"
          name="name"
          type="text"
          autoComplete="name"
          disabled={isPending}
          aria-describedby={state.errors?.name ? "ic-name-error" : undefined}
          className={fieldClass}
        />
        {state.errors?.name && (
          <span id="ic-name-error" className={errorClass} role="alert">
            {state.errors.name[0]}
          </span>
        )}
      </div>

      <div>
        <label htmlFor="ic-email" className={labelClass}>
          Email
        </label>
        <input
          id="ic-email"
          name="email"
          type="email"
          autoComplete="email"
          disabled={isPending}
          aria-describedby={state.errors?.email ? "ic-email-error" : undefined}
          className={fieldClass}
        />
        {state.errors?.email && (
          <span id="ic-email-error" className={errorClass} role="alert">
            {state.errors.email[0]}
          </span>
        )}
      </div>

      <div>
        <label htmlFor="ic-context" className={labelClass}>
          Tell us about yourself and your work
        </label>
        <textarea
          id="ic-context"
          name="context"
          rows={8}
          disabled={isPending}
          aria-describedby={state.errors?.context ? "ic-context-error" : undefined}
          className={`${fieldClass} resize-vertical min-h-[200px]`}
        />
        {state.errors?.context && (
          <span id="ic-context-error" className={errorClass} role="alert">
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
          {isPending ? "Sending..." : "Apply for representation"}
        </button>
      </div>
    </form>
  )
}
