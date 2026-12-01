import type { ReactNode } from "react"

export function FormActions({ children, studentForm = false, showPrivacy = true }: { children: ReactNode; studentForm?: boolean; showPrivacy?: boolean }) {
  return (
    <div className={studentForm ? "mt-8" : undefined}>
      {studentForm && <p className="mb-4 text-center text-sm text-[#162B6F]">For students under 13, a parent or guardian should submit this form using their own email address.</p>}
      <div className="flex items-center justify-center gap-4">
        {children}
        {showPrivacy && <a href="/privacy" target="_blank" rel="noopener noreferrer" className="shrink-0 text-sm text-[#162B6F] underline underline-offset-2">Privacy Policy<span className="sr-only"> (opens in a new tab)</span></a>}
      </div>
    </div>
  )
}
