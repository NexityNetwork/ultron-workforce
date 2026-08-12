import type { LucideIcon } from 'lucide-react'

/**
 * Toolbar presentation for a subflow container (Loop, Parallel).
 *
 * Mirrors the subset of `BlockConfig` the toolbar and editor read, so subflow
 * containers can sit alongside regular blocks in those surfaces.
 */
export interface SubflowToolConfig {
  type: string
  name: string
  icon: LucideIcon
  bgColor: string
  /** Documentation URL, when the deployment brands a docs site. */
  docsLink?: string
}
