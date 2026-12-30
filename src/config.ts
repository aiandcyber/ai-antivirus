import authConfig from '../auth.config.json'

/** Same Auth0 tenant / API audience as Tools + ytube-download desktop.
 *  Values: auth.config.json (also read by src-tauri/build.rs). */
export const AUTH0_DOMAIN =
  (import.meta.env.VITE_AUTH0_DOMAIN as string | undefined)?.trim() ||
  authConfig.domain
export const AUTH0_CLIENT_ID =
  (import.meta.env.VITE_AUTH0_CLIENT_ID as string | undefined)?.trim() ||
  authConfig.clientId
export const AUTH0_AUDIENCE =
  (import.meta.env.VITE_AUTH0_AUDIENCE as string | undefined)?.trim() ||
  authConfig.audience
/** Tools API — profile source of truth (same-origin proxy in Vite local preview). */
const TOOLS_API_DEFAULT = 'https://api.tools.ai-forall.org'
function resolveToolsApiBase(): string {
  const fromEnv = (import.meta.env.VITE_TOOLS_API_BASE as string | undefined)?.trim().replace(/\/$/, '')
  if (fromEnv) return fromEnv
  if (typeof window !== 'undefined') {
    const host = window.location.hostname
    if (host === 'localhost' || host === '127.0.0.1') return '/tools-api'
  }
  return TOOLS_API_DEFAULT
}
export const TOOLS_API_BASE = resolveToolsApiBase()
export const TOOLS_PLANS_URL = 'https://tools.ai-forall.org/plans'
export const TOOLS_PROFILE_URL = 'https://tools.ai-forall.org/profile'
export const TOOLS_KNOWN_ISSUES_URL = 'https://tools.ai-forall.org/help/known-issues'
export const PRIVACY_URL = 'https://ai-forall.org/privacy.html'
export const COMPANY_FOOTER = '© 2026 AI-forAll Hong Kong Limited'
