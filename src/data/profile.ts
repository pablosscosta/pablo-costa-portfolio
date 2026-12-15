export interface Profile {
  resumeUrl: string
  githubUrl: string
  linkedinUrl: string
  // Public Formspree endpoint: it only receives submissions, so it is not a secret.
  contactFormEndpoint: string
}

const profile: Profile = {
  resumeUrl: '/curriculo-pablo-costa.pdf',
  githubUrl: 'https://github.com/pablosscosta',
  linkedinUrl: 'https://www.linkedin.com/in/pablosilva013/',
  contactFormEndpoint: 'https://formspree.io/f/mppdnynj',
}

export default profile
