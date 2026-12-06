/**
 * Canonical origin of the live site. Override with NEXT_PUBLIC_SITE_URL when a
 * custom domain is attached. It is pinned rather than read from the host, because
 * the repo also deploys to Vercel mirrors, and every copy must point at the Netlify site.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return explicit.replace(/\/+$/, "")
  return "https://moiz-baloch.netlify.app"
}

export const SITE = {
  url: resolveSiteUrl(),
  name: "Abdul Moaiz",
  title: "Abdul Moaiz | AI/ML Engineer",
  description:
    "Abdul Moaiz is an AI/ML engineer in Multan, Pakistan, who builds LLM, computer vision and healthcare AI systems, from fine tuning and training models from scratch to shipping them in production apps.",
  github: "https://github.com/igmoiiz",
  linkedin: "https://www.linkedin.com/in/moiz-baloch-a615392b4",
} as const
