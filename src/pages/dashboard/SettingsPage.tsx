import { ShieldCheck, User, Unlock, Settings2, Moon } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="rounded-3xl border border-line bg-card p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-ink-faint">Settings</p>
            <h1 className="mt-2 text-3xl font-bold text-ink">Account preferences</h1>
            <p className="mt-2 text-sm text-ink-muted max-w-2xl">Manage your profile, security and notifications in one place.</p>
          </div>
          <button className="rounded-3xl border border-line px-5 py-3 text-sm font-semibold text-ink transition hover:bg-page">Edit profile</button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-line bg-card p-6 space-y-5">
          <div className="flex items-center gap-3 text-brand">
            <User size={18} />
            <p className="font-semibold text-ink">Profile</p>
          </div>
          <div className="rounded-3xl border border-line bg-page p-4">
            <p className="text-sm text-ink-muted">Name</p>
            <p className="mt-2 font-semibold text-ink">John Doe</p>
          </div>
          <div className="rounded-3xl border border-line bg-page p-4">
            <p className="text-sm text-ink-muted">Email</p>
            <p className="mt-2 font-semibold text-ink">john.doe@example.com</p>
          </div>
          <div className="rounded-3xl border border-line bg-page p-4">
            <p className="text-sm text-ink-muted">Country</p>
            <p className="mt-2 font-semibold text-ink">Nigeria</p>
          </div>
        </div>

        <div className="rounded-3xl border border-line bg-card p-6 space-y-5">
          <div className="flex items-center gap-3 text-brand">
            <ShieldCheck size={18} />
            <p className="font-semibold text-ink">Security</p>
          </div>
          <div className="rounded-3xl border border-line bg-page p-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-ink-muted">Two-factor authentication</p>
              <p className="text-sm font-semibold text-ink">Enabled</p>
            </div>
            <button className="rounded-3xl border border-line px-4 py-2 text-sm text-ink transition hover:bg-white">Manage</button>
          </div>
          <div className="rounded-3xl border border-line bg-page p-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-ink-muted">Change password</p>
              <p className="text-sm font-semibold text-ink">Last updated 30 days ago</p>
            </div>
            <button className="rounded-3xl border border-line px-4 py-2 text-sm text-ink transition hover:bg-white">Update</button>
          </div>
          <div className="rounded-3xl border border-line bg-page p-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-ink-muted">Dark mode</p>
              <p className="text-sm font-semibold text-ink">System default</p>
            </div>
            <button className="rounded-3xl border border-line px-4 py-2 text-sm text-ink transition hover:bg-white">Switch</button>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-line bg-card p-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-line bg-page p-5">
          <div className="flex items-center gap-3 text-brand">
            <Settings2 size={18} />
            <p className="font-semibold text-ink">API access</p>
          </div>
          <p className="mt-3 text-sm text-ink-muted">Manage API keys, webhook settings and developer access for enterprise workflows.</p>
        </div>
        <div className="rounded-3xl border border-line bg-page p-5">
          <div className="flex items-center gap-3 text-brand">
            <Unlock size={18} />
            <p className="font-semibold text-ink">Privacy</p>
          </div>
          <p className="mt-3 text-sm text-ink-muted">Control who can access your account and data across connected devices.</p>
        </div>
        <div className="rounded-3xl border border-line bg-page p-5">
          <div className="flex items-center gap-3 text-brand">
            <Moon size={18} />
            <p className="font-semibold text-ink">Theme</p>
          </div>
          <p className="mt-3 text-sm text-ink-muted">Keep the dashboard consistent with your app’s colors and branding.</p>
        </div>
      </div>
    </div>
  )
}
