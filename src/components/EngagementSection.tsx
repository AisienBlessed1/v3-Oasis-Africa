import { FormEvent, useState } from 'react';
import { CheckCircle2, Handshake, Heart, Stethoscope } from 'lucide-react';
import { CAMPAIGNS, FOUNDER_PROFILE, SPONSORSHIP_TIERS } from '../data/oasisData';

export type InquiryMode = 'partner' | 'volunteer' | 'pledge';

interface EngagementSectionProps {
  activeMode: InquiryMode;
  onModeChange: (mode: InquiryMode) => void;
}

interface SubmissionReceipt {
  reference: string;
  mode: InquiryMode;
  name: string;
  email: string;
  summary: string;
}

export function EngagementSection({ activeMode, onModeChange }: EngagementSectionProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [campaignId, setCampaignId] = useState(CAMPAIGNS[0].id);
  const [tierId, setTierId] = useState(SPONSORSHIP_TIERS[2].id);
  const [partnerType, setPartnerType] = useState('Hospital / Teaching Institution');
  const [volunteerDiscipline, setVolunteerDiscipline] = useState('Wound Care / Nursing Specialist');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please include a brief note regarding your inquiry or interest.');
      return;
    }

    setError(null);
    const chosenCampaign = CAMPAIGNS.find((c) => c.id === campaignId)?.title ?? 'General Initiative';
    const chosenTier = SPONSORSHIP_TIERS.find((t) => t.id === tierId);

    const summary =
      activeMode === 'pledge'
        ? `Campaign: ${chosenCampaign} · Level: ${chosenTier?.name} (${chosenTier?.range})`
        : activeMode === 'partner'
        ? `Partnership Track: ${partnerType}${organization ? ` (${organization})` : ''}`
        : `Clinical / Outreach Discipline: ${volunteerDiscipline}`;

    setReceipt({
      reference: `OAAWCI-${Math.floor(100000 + Math.random() * 900000)}`,
      mode: activeMode,
      name: trimmedName,
      email: trimmedEmail,
      summary,
    });
  };

  const resetForm = () => {
    setReceipt(null);
    setError(null);
    setMessage('');
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#F4F7F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative Column: Public Appeal */}
          <div className="lg:col-span-5 min-w-0 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9C7214] mb-2">
                06. Get Involved
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B462D] tracking-tight text-balance">
                Partner With Us to Preserve Limbs and Restore Lives
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#36423B] leading-relaxed">
              {FOUNDER_PROFILE.appealParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-[#D8E0DB] space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6860]">
                  Operational Hubs
                </p>
                <p className="text-sm font-semibold text-[#141B17] mt-1">
                  Benin City, Edo State (Headquarters) &amp; Abuja, Nigeria
                </p>
              </div>
              <div className="pt-4 border-t border-[#D8E0DB]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6860]">
                  Official Website
                </p>
                <p className="font-mono text-sm font-semibold text-[#0B462D] mt-1">
                  oasisafrica.org · Humanitarian Healthcare · Education · Innovation
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Portal */}
          <div className="lg:col-span-7 min-w-0 bg-white border border-[#D8E0DB] rounded-2xl p-5 sm:p-8">
            <div
              className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 bg-[#F4F7F5] border border-[#D8E0DB] rounded-xl mb-6"
              role="tablist"
              aria-label="Inquiry mode"
            >
              {[
                { id: 'partner' as InquiryMode, label: 'Become a Partner', icon: Handshake },
                { id: 'pledge' as InquiryMode, label: 'Sponsor / Pledge', icon: Heart },
                { id: 'volunteer' as InquiryMode, label: 'Volunteer Clinician', icon: Stethoscope },
              ].map((item) => {
                const Icon = item.icon;
                const active = activeMode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      onModeChange(item.id);
                      setReceipt(null);
                      setError(null);
                    }}
                    className={`inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#0B462D] text-white'
                        : 'text-[#36423B] hover:text-[#0B462D] hover:bg-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {receipt ? (
              <div className="py-6 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#0B462D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#0B462D]">
                      Thank You for Reaching Out
                    </h3>
                    <p className="text-sm text-[#36423B] mt-1">
                      Thank you, {receipt.name}. Your inquiry has been received by the Oasis Africa
                      coordination team, and we will follow up at {receipt.email}.
                    </p>
                  </div>
                </div>

                <dl className="bg-[#F4F7F5] border border-[#D8E0DB] rounded-xl p-5 divide-y divide-[#D8E0DB] text-sm">
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#5B6860]">Reference</dt>
                    <dd className="font-mono font-semibold text-[#0B462D]">{receipt.reference}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#5B6860]">Contact Email</dt>
                    <dd className="font-medium text-[#141B17]">{receipt.email}</dd>
                  </div>
                  <div className="py-2 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#5B6860]">Focus</dt>
                    <dd className="font-medium text-[#141B17] sm:text-right">{receipt.summary}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={resetForm}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B462D] hover:bg-[#11583A] rounded-lg transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {error && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="eng-name" className="block text-xs font-semibold text-[#36423B] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="eng-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dr. Adaobi Okafor"
                      required
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FCFDFC] border border-[#D8E0DB] rounded-lg focus:border-[#0B462D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="eng-email" className="block text-xs font-semibold text-[#36423B] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="eng-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@institution.org"
                      required
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FCFDFC] border border-[#D8E0DB] rounded-lg focus:border-[#0B462D] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="eng-org" className="block text-xs font-semibold text-[#36423B] mb-1.5">
                      Organization / Institution
                    </label>
                    <input
                      id="eng-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Hospital, NGO, or Corporation"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FCFDFC] border border-[#D8E0DB] rounded-lg focus:border-[#0B462D] focus:outline-none"
                    />
                  </div>

                  {activeMode === 'partner' && (
                    <div className="min-w-0">
                      <label htmlFor="eng-partner-type" className="block text-xs font-semibold text-[#36423B] mb-1.5">
                        Partnership Category
                      </label>
                      <select
                        id="eng-partner-type"
                        value={partnerType}
                        onChange={(e) => setPartnerType(e.target.value)}
                        className="w-full min-w-0 max-w-full px-3.5 py-2.5 text-sm bg-[#FCFDFC] border border-[#D8E0DB] rounded-lg focus:border-[#0B462D] focus:outline-none"
                      >
                        <option>Hospital / Teaching Institution</option>
                        <option>Philanthropic Foundation / Grantmaker</option>
                        <option>Corporate / Medical Supply Sponsor</option>
                        <option>Diaspora / Humanitarian Organization</option>
                        <option>Government / Regulatory Agency</option>
                      </select>
                    </div>
                  )}

                  {activeMode === 'volunteer' && (
                    <div className="min-w-0">
                      <label htmlFor="eng-vol-role" className="block text-xs font-semibold text-[#36423B] mb-1.5">
                        Clinical or Outreach Role
                      </label>
                      <select
                        id="eng-vol-role"
                        value={volunteerDiscipline}
                        onChange={(e) => setVolunteerDiscipline(e.target.value)}
                        className="w-full min-w-0 max-w-full px-3.5 py-2.5 text-sm bg-[#FCFDFC] border border-[#D8E0DB] rounded-lg focus:border-[#0B462D] focus:outline-none"
                      >
                        <option>Wound Care / Nursing Specialist</option>
                        <option>Physician / Surgeon</option>
                        <option>Diabetes Educator / Community Health Worker</option>
                        <option>Clinical Research / Data Coordinator</option>
                        <option>Medical Missions &amp; Logistics Support</option>
                      </select>
                    </div>
                  )}

                  {activeMode === 'pledge' && (
                    <div className="min-w-0">
                      <label htmlFor="eng-campaign" className="block text-xs font-semibold text-[#36423B] mb-1.5">
                        Target Campaign
                      </label>
                      <select
                        id="eng-campaign"
                        value={campaignId}
                        onChange={(e) => setCampaignId(e.target.value)}
                        className="w-full min-w-0 max-w-full px-3.5 py-2.5 text-sm bg-[#FCFDFC] border border-[#D8E0DB] rounded-lg focus:border-[#0B462D] focus:outline-none"
                      >
                        {CAMPAIGNS.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.title} (${c.target.toLocaleString()})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                {activeMode === 'pledge' && (
                  <div className="min-w-0">
                    <label htmlFor="eng-tier" className="block text-xs font-semibold text-[#36423B] mb-1.5">
                      Sponsorship / Giving Level
                    </label>
                    <select
                      id="eng-tier"
                      value={tierId}
                      onChange={(e) => setTierId(e.target.value)}
                      className="w-full min-w-0 max-w-full px-3.5 py-2.5 text-sm bg-[#FCFDFC] border border-[#D8E0DB] rounded-lg focus:border-[#0B462D] focus:outline-none"
                    >
                      {SPONSORSHIP_TIERS.map((tier) => (
                        <option key={tier.id} value={tier.id}>
                          {tier.name} ({tier.range})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label htmlFor="eng-message" className="block text-xs font-semibold text-[#36423B] mb-1.5">
                    Message / Collaboration Details *
                  </label>
                  <textarea
                    id="eng-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      activeMode === 'partner'
                        ? 'Describe your institution and how you would like to partner with Oasis Africa...'
                        : activeMode === 'volunteer'
                        ? 'Share your clinical credentials, availability, and region of interest (Abuja, Benin City, or virtual)...'
                        : 'Indicate whether you are inquiring about philanthropic funding, corporate sponsorship, or in-kind medical supplies...'
                    }
                    required
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FCFDFC] border border-[#D8E0DB] rounded-lg focus:border-[#0B462D] focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#5B6860]">
                    Our team responds to all partnership, donor, and clinician inquiries directly.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-[#06291A] bg-[#E2B340] hover:bg-[#d3a331] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Submit Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
