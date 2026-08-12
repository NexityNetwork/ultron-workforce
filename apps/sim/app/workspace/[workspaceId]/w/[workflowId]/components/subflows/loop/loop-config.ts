import type { SubflowToolConfig } from '@/app/workspace/[workspaceId]/w/[workflowId]/components/subflows/types'
import { RepeatIcon } from 'lucide-react'

/**
 * Loop tool configuration for the toolbar.
 * Defines the visual appearance of the Loop subflow container in the toolbar.
 */
export const LoopTool: SubflowToolConfig = {
  type: 'loop',
  name: 'Loop',
  icon: RepeatIcon,
  bgColor: '#2FB3FF',
}
