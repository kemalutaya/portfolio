import { asset } from '@/lib/asset'
/**
 * YOUR IDENTITY - start here.
 *
 * Everything that says who you are lives in this file: name, role, photo,
 * socials, email and the Home headline. All values are real and sourced from
 * the previous static site; figures keep their qualifiers attached.
 *
 * Page-specific copy (projects, services, FAQs) lives in the
 * other files in src/data/ and at the top of each view component.
 */

export type SocialLink = {
  label: string
  href: string
  iconPath: string
  /** Shown in the rail too. The résumé is not a rail icon: it has its own
   *  labelled button on Home and a text link on Contact (profile.resumeSrc). */
  rail?: boolean
}

export type Stat = { value: string; label: string }

export type Profile = {
  name: string
  /** First name, used in "Hi, I'm ___." on About. */
  firstName: string
  /** Role line under the name. */
  role: string
  /** Square image. An SVG, WebP or PNG with a transparent background looks best. */
  avatarSrc: string
  /** The healthcare résumé. Home and Contact link it by name. */
  resumeSrc: string
  email: string
  location: string
  /** Three short proof facts shown on phones under the Home lede. */
  stats: Stat[]
  displayName: { line1: string; line2: string }
  hero: {
    body: string
    portraitSrc: string
    portraitAlt: string
  }
  socials: SocialLink[]
}

export const profile: Profile = {
  name: 'Nooky Alutaya',
  firstName: 'Nooky',
  role: 'Medical Virtual Administrative Assistant',
  avatarSrc: asset('/kem-alutaya.jpg'),
  resumeSrc: asset('/Kem-Alutaya-Resume.pdf'),
  email: 'kemalutaya96@gmail.com',
  location: 'Philippines (GMT+8), aligned to US & UK hours',
  // Figures are representative workload from the most recent healthcare role;
  // the label keeps that qualifier attached rather than implying a career average.
  stats: [
    { value: '5+ yrs', label: 'Healthcare admin' },
    { value: '~50', label: 'Charts prepped / day, typical' },
    { value: 'GMT+8', label: 'Covers US & UK hours' },
  ],
  // The intro types this line, then flies it into the Home headline.
  displayName: { line1: 'Healthcare back-office,', line2: 'accurate at volume.' },
  hero: {
    body: 'Insurance verification, EMR support, chart preparation and documentation for U.S. and UK healthcare teams. Now moving into AI automation work.',
    portraitSrc: asset('/kem-alutaya.jpg'),
    portraitAlt: 'Nooky Alutaya',
  },
  socials: [
    { label: 'LinkedIn profile', href: 'https://www.linkedin.com/in/kalutaya/', iconPath: asset('/icons/linkedin.svg'), rail: true },
    { label: 'Facebook profile', href: 'https://www.facebook.com/nookyxz', iconPath: asset('/icons/facebook.svg'), rail: true },
    { label: 'OnlineJobs.ph profile', href: 'https://v2.onlinejobs.ph/jobseekers/info/1959769', iconPath: asset('/icons/briefcase.svg'), rail: true },
    { label: 'WhatsApp', href: 'https://wa.me/639504543924', iconPath: asset('/icons/whatsapp.svg'), rail: true },
    { label: 'Résumé (PDF)', href: asset('/Kem-Alutaya-Resume.pdf'), iconPath: asset('/icons/tools/doc.svg') },
  ],
}
