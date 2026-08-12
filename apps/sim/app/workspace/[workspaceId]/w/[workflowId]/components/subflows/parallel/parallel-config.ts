import type { SubflowToolConfig } from '@/app/workspace/[workspaceId]/w/[workflowId]/components/subflows/types'
import { SplitIcon } from 'lucide-react'

/**
 * Parallel tool configuration for the toolbar.
 * Defines the visual appearance of the Parallel subflow container in the toolbar.
 */
export const ParallelTool: SubflowToolConfig = {
  type: 'parallel',
  name: 'Parallel',
  icon: SplitIcon,
  bgColor: '#FEE12B',
}
