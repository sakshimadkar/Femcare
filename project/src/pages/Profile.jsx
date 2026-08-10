import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import SectionTitle from '../components/ui/SectionTitle'

export default function Profile() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text">Profile</h1>
        <p className="mt-1 text-sm text-muted">Manage your personal information.</p>
      </div>

      <Card>
        <SectionTitle align="left" title="Personal details" />
        <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
          <Input label="Full name" placeholder="" />
          <Input label="Email" type="email" placeholder="you@example.com" />
          <Input label="Date of birth" type="date" />
          <Input label="Cycle length (days)" type="number" placeholder="28" />
          <div className="sm:col-span-2">
            <Button type="submit">Save changes</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
