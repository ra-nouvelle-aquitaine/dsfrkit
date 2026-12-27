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
import { type Demande, useDemandes } from '../lib/demandes'
import { formatDayMonth, plural } from '../lib/format'
import { to } from '../lib/router'
import { currentAgent } from '../lib/service'
import { priorites } from '../lib/suivi'

/** Ce qui concerne l'agent connecté : dépôt du jour, échéance la plus proche, pièce à relancer. */
const notificationsDe = (demandes: Demande[]) => {
  const miennes = demandes.filter((demande) => demande.instructeur === currentAgent.id)
  const aSuivre = priorites(miennes)
  const nouvelle = miennes.find((demande) => demande.statut === 'a-instruire')
  const proche = aSuivre.find(({ motif }) => motif === 'echeance')
  const relance = aSuivre.find(({ motif }) => motif === 'relance')
  return [
    nouvelle && {
      id: nouvelle.id,
      label: `Nouvelle demande ${nouvelle.reference} à instruire`,
      when: `Déposée le ${formatDayMonth(nouvelle.depot)}`,
    },
    proche && {
      id: proche.demande.id,
      label: `La demande ${proche.demande.reference} arrive à échéance`,
      when: proche.jours === 0 ? 'Aujourd’hui' : `Dans ${plural(proche.jours, 'jour')}`,
    },
    relance && {
      id: relance.demande.id,
      label: `Pièce toujours attendue pour ${relance.demande.reference}`,
      when: `Depuis ${plural(relance.jours, 'jour')}`,
    },
  ].filter((item) => item !== undefined)
}

/**
 * Petit contenu interactif ancré à un bouton (une liste de liens) : `Popover`.
 * `DropdownMenu` est réservé aux listes d'actions, pas à un contenu à lire.
 */
export function NotificationsPopover() {
  const [open, setOpen] = useState(false)
  const notifications = notificationsDe(useDemandes())
  const label = `Notifications, ${notifications.length} non lues`

  return (
    <Popover open={open} onOpenChange={setOpen}>
      {/* Bouton à icône seule : nom accessible par aria-label, libellé visible au survol par Tooltip */}
      <Tooltip>
        <TooltipTrigger asChild>
          <PopoverTrigger asChild>
            <Button variant="tertiary" className="w-10 px-0" aria-label={label}>
              <Indicator
                count={notifications.length}
                show={notifications.length > 0}
                variant="info"
                placement="corner"
                aria-hidden="true"
              >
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
