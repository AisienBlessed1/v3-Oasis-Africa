import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Heart, X } from 'lucide-react';
import { CAMPAIGNS, SPONSORSHIP_TIERS, SponsorshipTier } from '../data/oasisData';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCampaignId?: string;
  initialTier?: SponsorshipTier;
}

export function SupportModal({
  isOpen,
  onClose,
  initialCampaignId,
  initialTier,
}: SupportModalProps) {
  const [campaignId, setCampaignId] = useState(initialCampaignId ?? CAMPAIGNS[0].id);
  const [amount, setAmount] = useState(initialTier ? String(initialTier.minAmount) : '500');
  const [inKind, setInKind] = useState(false);
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [consentAck, setConsentAck] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialCampaignId) setCampaignId(initialCampaignId);
    if (initialTier) setAmount(String(initialTier.minAmount));
  }, [initialCampaignId, initialTier]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedCampaign = CAMPAIGNS.find((c) => c.id === campaignId) ?? CAMPAIGNS[0];

  const matchingTier =
    [...SPONSORSHIP_TIERS]
      .reverse()
      .find((t) => Number(amount || 0) >= t.minAmount) ?? SPONSORSHIP_TIERS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!inKind && (Number.isNaN(numericAmount) || numericAmount < 50)) {
      setError('Minimum monetary sponsorship pledge is $50 USD (or select in-kind support).');
      return;
    }
    if (!donorName.trim()) {
      setError('Please enter your name or organization.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmittedRef(`OASIS-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  const handleClose = () => {
    setSubmittedRef(null);
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#06291A]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="support-modal-title"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-xl bg-[#FCFDFC] border border-[#D8E0DB] rounded-2xl overflow-hidden shadow-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0B462D] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E2B340] mb-1">
              Oasis Africa Philanthropy &amp; Sponsorship
            </p>
            <h2 id="support-modal-title" className="font-serif text-2xl font-bold">
              Support Limb Preservation in Africa
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close support dialog"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {submittedRef ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#0B462D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#0B462D]">
                    Support Pledge Recorded
                  </h3>
                  <p className="text-sm text-[#36423B] mt-1">
                    Thank you, {donorName}. Our philanthropy team will follow up at {donorEmail}{' '}
                    with next steps and donor documentation.
                  </p>
                </div>
              </div>

              <dl className="bg-[#F4F7F5] border border-[#D8E0DB] rounded-xl p-4 divide-y divide-[#D8E0DB] text-sm">
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#5B6860]">Reference ID</dt>
                  <dd className="font-mono font-semibold text-[#0B462D]">{submittedRef}</dd>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#5B6860]">Campaign</dt>
                  <dd className="font-semibold text-[#141B17]">{selectedCampaign.title}</dd>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#5B6860]">Commitment</dt>
                  <dd className="font-mono font-semibold text-[#141B17]">
                    {inKind
                      ? 'In-Kind Medical / Educational Support'
                      : `$${Number(amount).toLocaleString()} USD (${matchingTier.name})`}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 text-sm font-semibold text-white bg-[#0B462D] hover:bg-[#11583A] rounded-lg transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800"
                >
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="modal-campaign" className="block text-xs font-semibold text-[#36423B] mb-1.5">
                  Select Campaign
                </label>
                <select
                  id="modal-campaign"
                  value={campaignId}
                  onChange={(e) => setCampaignId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8E0DB] rounded-lg focus:border-[#0B462D] focus:outline-none"
                >
                  {CAMPAIGNS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title} — Goal ${c.target.toLocaleString()} USD
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="modal-amount" className="text-xs font-semibold text-[#36423B]">
                    Pledge Amount (USD)
                  </label>
                  <span className="text-xs font-medium text-[#9C7214]">
                    {inKind ? 'In-Kind Donation' : matchingTier.name}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2 mb-2.5">
                  {[100, 500, 1000, 5000].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setInKind(false);
                        setAmount(String(preset));
                      }}
                      className={`py-2 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                        !inKind && Number(amount) === preset
                          ? 'bg-[#0B462D] text-white border-[#0B462D]'
                          : 'bg-[#F4F7F5] text-[#141B17] border-[#D8E0DB] hover:border-[#0B462D]'
                      }`}
                    >
                      ${preset.toLocaleString()}
                    </button>
                  ))}
                </div>

                <input
                  id="modal-amount"
                  type="number"
                  min={50}
                  step={50}
                  disabled={inKind}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-[#D8E0DB] rounded-lg focus:border-[#0B462D] focus:outline-none disabled:bg-[#F4F7F5] disabled:text-[#5B6860]"
                />

                <label className="mt-2.5 inline-flex items-center gap-2 text-xs text-[#36423B] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inKind}
                    onChange={(e) => setInKind(e.target.checked)}
                    className="rounded border-[#D8E0DB] text-[#0B462D]"
                  />
                  <span>In-kind medical equipment, wound supplies, or clinical services instead</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-name" className="block text-xs font-semibold text-[#36423B] mb-1.5">
                    Name or Organization *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="Full name or foundation"
                    required
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8E0DB] rounded-lg focus:border-[#0B462D] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="modal-email" className="block text-xs font-semibold text-[#36423B] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    placeholder="contact@domain.org"
                    required
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8E0DB] rounded-lg focus:border-[#0B462D] focus:outline-none"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2 text-xs text-[#5B6860] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentAck}
                  onChange={(e) => setConsentAck(e.target.checked)}
                  className="mt-0.5 rounded border-[#D8E0DB] text-[#0B462D]"
                />
                <span>
                  I consent to Oasis Africa contacting me regarding sponsorship acknowledgment,
                  restricted fund documentation, and charitable receipting.
                </span>
              </label>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 text-sm font-semibold text-[#06291A] bg-[#E2B340] hover:bg-[#d3a331] rounded-lg transition-colors cursor-pointer"
              >
                <Heart className="w-4 h-4" aria-hidden="true" />
                <span>Submit Support Pledge</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
