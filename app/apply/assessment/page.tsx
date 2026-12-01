"use client"

import type React from "react"
import { useRef, useState } from "react"
import { oswald, inter } from "@/lib/fonts"
import { SiteHeader } from "@/components/site-header"
import { FormActions } from "@/components/form-actions"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

const BRAND_HEADING = "#162b6f"
const BRAND_LABEL = "#4a5aa6"
const UNDERLINE = "#c7cfe8"
const BRAND_BTN = "#5570b4"
const BRAND_BTN_HOVER = "#4b66ab"

function InputUnderline(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const { className, ...rest } = props
  return (
    <input
      {...rest}
      className={[
        "w-full bg-[#f8f9fc] px-3 py-2",
        "rounded-none",
        "border-0 border-b",
        "border-[var(--underline)]",
        "focus:outline-none focus:ring-0 focus:border-[var(--heading)]",
        "placeholder:text-slate-400",
        className || "",
      ].join(" ")}
      style={
        {
          "--underline": UNDERLINE,
          "--heading": BRAND_HEADING,
        } as React.CSSProperties
      }
    />
  )
}

function TextareaUnderline(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const { className, ...rest } = props
  return (
    <textarea
      {...rest}
      className={[
        "w-full bg-[#f8f9fc] px-3 py-2 min-h-[130px]",
        "rounded-none resize-y",
        "border-0 border-b",
        "border-[var(--underline)]",
        "focus:outline-none focus:ring-0 focus:border-[var(--heading)]",
        "placeholder:text-slate-400",
        className || "",
      ].join(" ")}
      style={
        {
          "--underline": UNDERLINE,
          "--heading": BRAND_HEADING,
        } as React.CSSProperties
      }
    />
  )
}

export default function AssessmentPage() {
  const formRef = useRef<HTMLFormElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [fileName, setFileName] = useState("No file chosen")
  const [fileObj, setFileObj] = useState<File | null>(null)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const onFileChanged = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (!f) return
    if (!f.name.toLowerCase().endsWith(".pdf")) {
      e.target.value = ""
      setFileObj(null)
      setFileName("No file chosen")
      setError("Please choose a PDF file.")
      fileInputRef.current?.focus()
      return
    }
    setFileObj(f)
    setFileName(f.name)
    setError(null)
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSuccess(null)
    setError(null)

    if (!fileObj) {
      setError("Please attach your assessment PDF.")
      fileInputRef.current?.focus()
      return
    }

    try {
      setIsSubmitting(true)
      const fd = new FormData(e.currentTarget)
      // Ensure the file is included with the name "attachment"
      fd.set("attachment", fileObj, fileObj.name)

      const res = await fetch("/api/assessment/submit", {
        method: "POST",
        body: fd,
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data?.error || "Submission failed")
      }

      setSuccess("Assessment submitted successfully. Thank you!")

      // Reset form safely
      if (formRef.current) {
        formRef.current.reset()
      }

      // Reset file state
      setFileObj(null)
      setFileName("No file chosen")
    } catch (err: any) {
      setError(err?.message || "Something went wrong. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className={inter.className}>
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-5 md:px-6 py-12 md:py-16">
        <h1
          className={`${oswald.className} font-bold leading-tight text-4xl md:text-[40px]`}
          style={{ color: BRAND_HEADING }}
        >
          Submit your child&apos;s readiness assessment
        </h1>

        <p className="mt-4 text-slate-700">This form is for parents and guardians.</p>

        <ul className="mt-6 list-disc pl-5 space-y-2 text-slate-700 max-w-4xl">
          <li>
            The assessment file sent to you includes detailed instructions on how your child should complete and submit
            their work.
          </li>
          <li>
            It is best to give your child a few days to a week to complete the Readiness Assessment. Encourage them to
            take their time, think hard, and show the steps on how they arrived at each solution.
          </li>
          <li>
            Scan your child&apos;s completed pages into a single, clear, and legible PDF file. Name the file using your
            child&apos;s name (assessment_firstname_lastname.pdf), then upload it below along with your own name and
            email address.
          </li>
        </ul>

        <form ref={formRef} className="mt-12" onSubmit={onSubmit}>
          <h2 className={`${oswald.className} mb-2 text-2xl font-bold`} style={{ color: BRAND_HEADING }}>
            Submission form
          </h2>
          <p id="assessment-required-note" className="mb-6 text-sm text-slate-600">
            Asterisks indicate required fields.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <label htmlFor="parent-first-name" className="block text-[13px] mb-2" style={{ color: BRAND_LABEL }}>
                Parent or guardian&apos;s first name <span aria-hidden="true">*</span>
              </label>
              <InputUnderline id="parent-first-name" name="firstName" autoComplete="given-name" required />
            </div>

            <div className="md:row-span-2">
              <label htmlFor="parent-message" className="block text-[13px] mb-2" style={{ color: BRAND_LABEL }}>
                Message from parent or guardian (optional)
              </label>
              <TextareaUnderline id="parent-message" name="message" placeholder="Type a short message (optional)" />
            </div>

            <div>
              <label htmlFor="parent-last-name" className="block text-[13px] mb-2" style={{ color: BRAND_LABEL }}>
                Parent or guardian&apos;s last name <span aria-hidden="true">*</span>
              </label>
              <InputUnderline id="parent-last-name" name="lastName" autoComplete="family-name" required />
            </div>

            <div>
              <label htmlFor="parent-email" className="block text-[13px] mb-2" style={{ color: BRAND_LABEL }}>
                Parent or guardian&apos;s email address <span aria-hidden="true">*</span>
              </label>
              <InputUnderline id="parent-email" name="email" type="email" autoComplete="email" required />
            </div>

            <div className="md:col-span-1">
              <label htmlFor="assessment-file" className="block text-[13px] mb-2" style={{ color: BRAND_LABEL }}>
                Child&apos;s completed assessment (PDF) <span aria-hidden="true">*</span>
              </label>
              <div className="flex items-center gap-4">
                <input
                  id="assessment-file"
                  ref={fileInputRef}
                  type="file"
                  name="attachment"
                  accept="application/pdf"
                  aria-required="true"
                  aria-invalid={error === "Please attach your assessment PDF." || error === "Please choose a PDF file."}
                  aria-describedby={`assessment-file-help assessment-file-name${error ? " assessment-form-error" : ""}`}
                  className="peer sr-only"
                  onChange={onFileChanged}
                />
                <label
                  htmlFor="assessment-file"
                  aria-hidden="true"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md border px-4 py-2 transition peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-[#162b6f] peer-focus-visible:ring-offset-2"
                  style={{
                    color: BRAND_BTN,
                    borderColor: BRAND_BTN,
                  }}
                >
                  <span>Choose PDF</span>
                  <Plus aria-hidden="true" className="h-4 w-4" />
                </label>
              </div>
              <p id="assessment-file-help" className="mt-2 text-[13px] text-slate-600">PDF only. Required.</p>
              <p id="assessment-file-name" className="mt-1 text-[13px] text-slate-500" role="status" aria-live="polite" aria-atomic="true">{fileName}</p>
            </div>
          </div>

          <p className="mt-6 max-w-4xl text-sm leading-relaxed text-slate-600">
            Please include only the assessment pages in the PDF. Our <a href="/privacy" className="text-[#162b6f] underline underline-offset-2">Privacy Policy</a> explains how MathNuts stores submissions and how you can request deletion.
          </p>

          <div className="mt-6 min-h-[24px]">
            {success && <p className="text-green-700 font-medium" role="status" aria-live="polite">{success}</p>}
            {error && <p id="assessment-form-error" className="text-red-700" role="alert">{error}</p>}
          </div>

          <FormActions studentForm showPrivacy={false}>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-[300px] md:w-[360px] py-5 text-white"
              style={{ backgroundColor: BRAND_BTN }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = BRAND_BTN_HOVER)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = BRAND_BTN)}
            >
              {isSubmitting ? "Submitting..." : "Submit assessment"}
            </Button>
          </FormActions>
        </form>
      </main>
      <SiteFooter />
    </div>
  )
}
