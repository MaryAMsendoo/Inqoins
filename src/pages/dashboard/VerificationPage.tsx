import { ArrowUpRight, CheckCircle, FileText, ShieldCheck, UserCheck } from 'lucide-react'

const steps = [
  { title: 'Identity verification', description: 'Submit government ID and selfie.', status: 'completed' },
  { title: 'Address verification', description: 'Confirm your billing or utility address.', status: 'completed' },
  { title: 'Business verification', description: 'Enable OTC, API and higher limits.', status: 'pending' },
]

export default function VerificationPage() {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="rounded-3xl border border-line bg-card p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-ink-faint">Verification</p>
            <h1 className="mt-2 text-3xl font-bold text-ink">KYC & account verification</h1>
            <p className="mt-2 text-sm text-ink-muted max-w-2xl">Complete the steps below to unlock higher limits, API access, and OTC support.</p>
          </div>
          <button className="rounded-3xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover">Continue verification</button>
        </div>
      </div>

      <div className="rounded-3xl border border-line bg-card p-6">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-line">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-ink-faint">Status</p>
            <h2 className="text-xl font-bold text-ink">Verification progress</h2>
          </div>
          <div className="rounded-full bg-brand-light px-4 py-2 text-sm font-semibold text-brand">67% complete</div>
        </div>

        <div className="mt-6 space-y-4">
          {steps.map((step) => (
            <div key={step.title} className="rounded-3xl border border-line bg-page p-5 flex items-center gap-4">
              <div className={`rounded-3xl p-3 ${step.status === 'completed' ? 'bg-up-light text-up' : 'bg-page text-ink-muted'}`}>
                {step.status === 'completed' ? <CheckCircle size={18} /> : <FileText size={18} />}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-ink">{step.title}</p>
                <p className="text-sm text-ink-muted">{step.description}</p>
              </div>
              <div className="text-sm font-semibold text-ink">{step.status}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-line bg-page p-5">
          <div className="flex items-center gap-3 text-brand">
            <ShieldCheck size={18} />
            <p className="font-semibold text-ink">Secure platform</p>
          </div>
          <p className="mt-3 text-sm text-ink-muted">Your identity is protected with secure encryption and strict data handling.</p>
        </div>
        <div className="rounded-3xl border border-line bg-page p-5">
          <div className="flex items-center gap-3 text-brand">
            <UserCheck size={18} />
            <p className="font-semibold text-ink">Verified access</p>
          </div>
          <p className="mt-3 text-sm text-ink-muted">Verification unlocks API, invoice and OTC capabilities for business use.</p>
        </div>
        <div className="rounded-3xl border border-line bg-page p-5">
          <div className="flex items-center gap-3 text-brand">
            <ArrowUpRight size={18} />
            <p className="font-semibold text-ink">Higher limits</p>
          </div>
          <p className="mt-3 text-sm text-ink-muted">Complete all steps to increase deposit, withdrawal and trading limits instantly.</p>
        </div>
      </div>
    </div>
  )
}
