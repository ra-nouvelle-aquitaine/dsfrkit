import { RiNotification3LineIcon } from '@dsfrkit/icons'
import {
  Button,
  Indicator,
  Link,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Text,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@dsfrkit/react'
import { useState } from 'react'
import { to } from '../lib/router'

const notifications = [
  { id: '1', label: 'Nouvelle demande ECO-2026-0001 à instruire', when: 'Il y a 5 min' },
  { id: '3', label: 'Pièce reçue pour ECO-2026-0003', when: 'Il y a 2 h' },
  { id: '6', label: 'Demande ECO-2026-0006 réaffectée', when: 'Hier' },
]

/**
 * Petit contenu interactif ancré à un bouton (une liste de liens) : `Popover`.
 * `DropdownMenu` est réservé aux listes d'actions, pas à un contenu à lire.
 */
export function NotificationsPopover() {
  const [open, setOpen] = useState(false)
  const label = `Notifications, ${notifications.length} non lues`

  return (
    <Popover open={open} onOpenChange={setOpen}>
      {/* Bouton à icône seule : nom accessible par aria-label, libellé visible au survol par Tooltip */}
      <Tooltip>
        <TooltipTrigger asChild>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="sm" aria-label={label}>
              <Indicator count={notifications.length} placement="corner" aria-hidden="true">
                <RiNotification3LineIcon size={20} aria-hidden="true" />
              </Indicator>
            </Button>
          </PopoverTrigger>
        </TooltipTrigger>
        {/* Outil d'en-tête, en haut de l'écran : l'infobulle s'ouvre dessous */}
        <TooltipContent side="bottom">Notifications</TooltipContent>
      </Tooltip>
      <PopoverContent align="end" className="w-80 p-0">
        <Text weight="bold" className="m-0 border-b border-border px-4 py-3">
          Notifications
        </Text>
        <ul className="m-0 list-none p-0">
          {notifications.map((notification) => (
            <li key={notification.id} className="border-b border-border px-4 py-3 last:border-b-0">
              <Link
                href={to(`/gestion/demandes/${notification.id}`)}
                onClick={() => setOpen(false)}
                className="text-sm"
              >
                {notification.label}
              </Link>
              <Text size="1" className="m-0 mt-1 text-foreground-muted">
                {notification.when}
              </Text>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  )
}
