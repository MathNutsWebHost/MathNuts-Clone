import { LegalDocument } from "@/components/legal-document"

export const metadata = { title: "MathNuts Website Terms of Service" }

export default function Page() {
  return (
    <LegalDocument title="MathNuts Website Terms of Service">
      <p>{"These terms apply when you use "}<a href="/">www.mathnuts.org</a>{" to explore MathNuts classes, contact the program, apply, or submit a readiness assessment."}</p>
      <h2>{"Applications and enrollment"}</h2>
      <p>{"Please provide accurate information and an email address where we can reach your family. If you are a parent or guardian completing an application, submit information only for a student you are authorized to represent. For a child under 13, please complete the forms and upload the student’s work on their behalf."}</p>
      <p>{"We review applications and may invite a student to complete a readiness assessment. An application or completed assessment does not guarantee admission, placement in a particular class, or financial assistance. If we offer your student a place, please review the schedule, tuition, and enrollment arrangements provided with the offer before accepting."}</p>
      <h2>{"Student work"}</h2>
      <p>{"The readiness assessment helps us understand how a student thinks. The work submitted should be the student’s own and should follow the instructions provided with the assessment."}</p>
      <p>{"Students retain ownership of their original work. By submitting it, the student or their parent or guardian gives MathNuts permission to receive, store, and review it for application and placement purposes. If MathNuts wishes to feature an identifiable student’s work on the website or in promotional materials, we will ask for separate permission."}</p>
      <p>{"We retain applications and readiness assessments only for placement review and related follow-up. The deletion deadlines in our "}<a href="/privacy">Privacy Policy</a>{" apply whether or not a student enrolls. Parents and guardians may request earlier deletion using the contact information in that policy."}</p>
      <h2>{"Website and teaching materials"}</h2>
      <p>{"MathNuts and its contributors retain their rights in the original text, course descriptions, and teaching materials they create. Images and other third-party materials belong to their respective rights holders."}</p>
      <p>{"Families may read the website and use materials provided to them to explore the program, complete an application, or participate in a class. Please ask permission before publicly posting assessment questions, distributing course materials outside the class, or using MathNuts materials commercially."}</p>
      <h2>{"Appropriate use"}</h2>
      <p>{"Please use the forms for program-related inquiries and submissions. Do not impersonate someone else, submit another student’s work as your own, upload harmful files, or attempt to access another family’s information."}</p>
      <h2>{"Privacy and contact"}</h2>
      <p>{"Our "}<a href="/privacy">Privacy Policy</a>{" explains how we handle contact messages, applications, and student assessments. For questions about these terms or permission to reuse materials, email "}<a href="mailto:mathnuts@googlegroups.com">mathnuts@googlegroups.com</a>{"."}</p>
      <a download href="/MathNuts-Terms-of-Service.pdf">Download Terms of Service (PDF)</a>
    </LegalDocument>
  )
}
