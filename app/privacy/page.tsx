import { LegalDocument } from "@/components/legal-document"

export const metadata = { title: "MathNuts Privacy Policy" }

export default function Page() {
  return (
    <LegalDocument title="MathNuts Privacy Policy">
      <p>{"This policy explains what happens to information that families share through the contact form, application, and readiness assessment at "}<a href="/">www.mathnuts.org</a>{"."}</p>
      <h2>{"What we collect and why"}</h2>
      <p>{"When you contact us, we receive the name, email address, and message you enter. We use them to answer your question and follow up about your interest in MathNuts."}</p>
      <p>{"When you apply, we receive the parent’s and student’s names, a contact email address, and any age, schooling, or phone information you provide. We ask about the student’s math reading, coursework, contests, activities, and approach to challenging problems. These details help us understand the student’s experience, review the application, and contact your family about next steps."}</p>
      <p>{"When you submit a readiness assessment, we receive the name, email address, message, and PDF you submit. The PDF may contain the student’s name, handwriting, and mathematical work. We review the work to understand the student’s reasoning and help identify a suitable class. Please upload only the requested assessment pages."}</p>
      <h2>{"How MathNuts uses Google services"}</h2>
      <p>{"MathNuts uses its connected Google account to receive and organize submissions. When you send a contact form or application, we receive the information through Gmail, where a copy is kept. We also use Google Sheets and Google Docs to organize and save applicant and inquiry information. Google Drive stores applicant records and submitted materials, including readiness assessments. A submission can therefore appear in more than one place, such as an email and an application record."}</p>
      <p>{"Google processes this information as the provider of these services. MathNuts uses the records to respond to inquiries, review applications and assessments, and communicate with families."}</p>
      <p>{"Entering your email address in a form gives us a way to contact you. It does not, by itself, give MathNuts access to your Gmail inbox or Google Drive."}</p>
      <p>{"MathNuts requests only the Gmail send permission (https://www.googleapis.com/auth/gmail.send). MathNuts uses it to send confirmation and follow-up messages from its connected account. MathNuts does not use this permission to read messages in the inbox. MathNuts’s use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements."}</p>
      <p>{"The account holder can disconnect MathNuts through "}<a href="https://myaccount.google.com/connections">Google Account connections</a>{". Disconnecting stops future access through that authorization. To request removal of a submission already saved by MathNuts, use the contact information below."}</p>
      <h2>{"Website hosting"}</h2>
      <p>{"Vercel hosts the website. When you visit, Vercel may process technical information, such as your IP address and details about the page request, to deliver the site and help keep it secure."}</p>
      <h2>{"Access, retention, and deletion"}</h2>
      <p>{"Within MathNuts, the program controller or administrator can access family submissions. We follow the same deletion schedule for all families and delete information earlier when we no longer need it for the purpose described below."}</p>
      <p>{"Contact form messages and replies. To answer your inquiry and related follow-up questions. We delete these records within 30 days after our last exchange."}</p>
      <p>{"Applications, readiness assessment PDFs, review notes, and related emails. To evaluate placement and answer questions about the decision. We delete these records within 30 days after we send a final decision, receive a withdrawal, or close the application, whichever happens first. This also applies when a student enrolls."}</p>
      <p>{"Enrolled student’s name, parent or guardian’s contact details, and class placement. To run the class and send final class communications. We delete these records within 30 days after the student’s participation ends."}</p>
      <p>{"If we are waiting for a family to complete an application or respond, we close the application after 30 days without a response. We close any remaining applications when that admissions cycle ends."}</p>
      <p>{"The schedule covers copies MathNuts controls in Gmail, Google Drive, Google Sheets, Google Docs, and downloaded or exported files. If a specific legal obligation requires us to preserve a record, we keep only what is required and delete it when that obligation ends."}</p>
      <h2>{"Parents and students"}</h2>
      <p>{"For a student under 13, we ask a parent or guardian to use their own contact email, complete the forms, and upload the student’s work on their behalf."}</p>
      <p>{"You may ask to review, correct, or delete information you submitted. Parents and guardians may request earlier deletion or ask us to stop using their child’s information. Email "}<a href="mailto:mathnuts@googlegroups.com">mathnuts@googlegroups.com</a>{" with the subject Privacy request and tell us which form you used. Please leave assessment files and sensitive details out of your initial message. We may ask for enough information to confirm that you are authorized to make the request, then act promptly. If deleting a pending application means we can no longer evaluate it, we will explain that to you."}</p>
      <h2>{"Policy updates"}</h2>
      <p>{"We will post updates on this page and identify the date of the latest revision. For questions about this policy, contact "}<a href="mailto:mathnuts@googlegroups.com">mathnuts@googlegroups.com</a>{"."}</p>
      <a download href="/MathNuts-Privacy-Policy.pdf">Download Privacy Policy (PDF)</a>
    </LegalDocument>
  )
}
