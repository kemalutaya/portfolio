export type QA = { q: string; a: string }

/**
 * The questions people ask before they email. One list, used by the FAQ
 * accordion on the Contact view (and the legacy long-scroll FAQ section).
 * Every answer is condensed from the live site (About, Work Experience,
 * Data Handling, Contact, the /va page) or PRODUCT.md. The accordion list
 * scrolls inside its plate, so seven short answers fit.
 */
export const FAQS: QA[] = [
  {
    q: 'What hours do you work?',
    a: 'I’m based in the Philippines (PHT, GMT+8) and work aligned to UK and U.S. business hours. I have night-shift experience, and my current role is flexible across time zones.',
  },
  {
    q: 'Are you HIPAA trained, and will you sign a BAA?',
    a: 'Yes. I’m HIPAA Certified by Biologix (2024, renewed 2026), and I’ll sign a Business Associate Agreement as part of onboarding, alongside any NDA or confidentiality terms your practice requires.',
  },
  {
    q: 'Do you do clinical work?',
    a: 'No. I support administrative, operational and documentation work. Clinical judgment, diagnosis and complex-case decisions stay with licensed clinical personnel, and I escalate rather than guess.',
  },
  {
    q: 'How is your workspace set up?',
    a: 'I work from a private room with a door that closes, never a shared or public space. I use two-factor authentication, device password and encryption, a password manager, and current antivirus and firewall. A backup laptop, two backup power supplies and backup internet cover outages.',
  },
  {
    q: 'Which systems have you used?',
    a: 'Compulink and PointClickCare for EMR work; Availity, NJMMIS, UnitedHealthcare, Davis Vision and March Vision for eligibility; Microsoft Office and Outlook daily. My current role runs on a locked-down remote desktop, so I’m used to working within access controls.',
  },
  {
    q: 'Do you use AI tools?',
    a: 'Yes, Claude and ChatGPT, for drafting, formatting and checking my own work. I keep patient information out of them: anything with PHI stays inside the practice’s own systems. I’ve also completed Claude Academy courses on AI fluency and on what AI can and can’t do, and I’m learning Claude Code. My automation projects for a family business are still in discovery.',
  },
  {
    q: 'What kind of role is not a fit?',
    a: 'My strongest fit is back-office operations or admin work where I can also build automations. I don’t take phone-heavy roles, such as high-volume inbound calls, outbound sales or cold-calling, and I’d rather say that upfront.',
  },
  {
    q: 'When can you start?',
    a: 'I’m currently employed, so we would agree a start date together. I’m open to full-time or part-time remote roles, and to contract work.',
  },
]
