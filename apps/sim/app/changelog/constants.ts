import { getEnv } from '@/lib/core/config/env'

/**
 * `owner/repo` whose GitHub releases feed the changelog timeline.
 *
 * Empty by default so a deployment never publishes another project's release
 * history; set `NEXT_PUBLIC_CHANGELOG_REPO` to enable the feed.
 */
export const CHANGELOG_REPO = getEnv('NEXT_PUBLIC_CHANGELOG_REPO') ?? ''
