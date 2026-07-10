export type AgendaItem = {
  time: string
  title: string
  type: 'opening' | 'session' | 'culture' | 'performance' | 'closing' | 'party'
}

export const agendaItems: AgendaItem[] = [
  { time: '1:00 PM', title: 'Opening by Host', type: 'opening' },
  { time: '1:45 PM', title: 'SDGs and Sustainable Development Session', type: 'session' },
  { time: '2:30 PM', title: 'What is AIESEC', type: 'session' },
  { time: '3:15 PM', title: 'Culture Space', type: 'culture' },
  { time: '4:00 PM', title: 'Travel Panel', type: 'session' },
  { time: '4:45 PM', title: 'Culture Booths Activities', type: 'culture' },
  { time: '5:30 PM', title: 'Cultural Show', type: 'performance' },
  { time: '6:15 PM', title: 'Scaled Up', type: 'performance' },
  { time: '7:00 PM', title: 'Cultural Show', type: 'performance' },
  { time: '7:45 PM', title: 'Travel with AIESEC', type: 'session' },
  { time: '8:30 PM', title: 'Closing', type: 'closing' },
  { time: '9:15 PM', title: 'After Party', type: 'party' },
]

export const agendaTypeColors: Record<AgendaItem['type'], string> = {
  opening: 'bg-gv-purple',
  session: 'bg-gv-purple-dark',
  culture: 'bg-gv-teal',
  performance: 'bg-gv-orange',
  closing: 'bg-gv-purple',
  party: 'bg-gv-orange-light',
}
