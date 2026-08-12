import { getEnv } from '@/lib/core/config/env'
import { getBaseUrl } from '@/lib/core/utils/urls'

const FALLBACK_SITE_URL = 'http://localhost:3000'

/**
 * Public base URL of this deployment, without a trailing slash.
 *
 * Wraps {@link getBaseUrl} for content surfaces — canonical tags, sitemaps,
 * structured data, RSS, and marketing copy — which previously inlined a
 * hardcoded origin and so could never fail. Unlike `getBaseUrl`, this never
 * throws: those surfaces are rendered during static generation, where an
 * unset `NEXT_PUBLIC_APP_URL` would abort the whole build rather than degrade
 * one link. Use `getBaseUrl` directly for webhooks and OAuth callbacks, where
 * a wrong origin is worse than a hard failure.
 */
export function getSiteUrl(): string {
  const configured = getEnv('NEXT_PUBLIC_APP_URL')?.trim()
  if (!configured) {
    return FALLBACK_SITE_URL
  }

  return getBaseUrl().replace(/\/+$/, '')
}
