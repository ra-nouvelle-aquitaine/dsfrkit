import { Avatar, AvatarFallback } from '@dsfrkit/react'
import type { Agent } from '../lib/service'

/** Initiales d'un agent. Décoratif : le nom est toujours écrit à côté. */
export function AgentAvatar({ agent, className }: { agent: Agent; className?: string }) {
  return (
    <Avatar size="sm" className={className} aria-hidden="true">
      <AvatarFallback className="bg-[var(--background-action-low-blue-france)] text-[var(--text-action-high-blue-france)]">
        {agent.initials}
      </AvatarFallback>
    </Avatar>
  )
}
