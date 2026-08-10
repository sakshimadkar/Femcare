import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import SectionTitle from '../components/ui/SectionTitle'
import Badge from '../components/ui/Badge'

const SETTINGS_SECTIONS = [
  { title: 'Notifications', desc: 'Reminders for cycle, hydration & medication.', tone: 'primary' },
  { title: 'Privacy', desc: 'Control how your data is stored and shared.', tone: 'pink' },
  { title: 'Appearance', desc: 'Theme and display preferences.', tone: 'secondary' },
]

export default function Settings() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text">Settings</h1>
        <p className="mt-1 text-sm text-muted">Customize your FemCare experience.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {SETTINGS_SECTIONS.map((s) => (
          <Card key={s.title}>
            <div className="flex items-start justify-between">
              <SectionTitle align="left" title={s.title} />
              <Badge tone={s.tone}>•</Badge>
            </div>
            <p className="mt-2 text-sm text-muted">{s.desc}</p>
            <Button variant="outline" size="sm" className="mt-4">Manage</Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
