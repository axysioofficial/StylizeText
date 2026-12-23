import { BadgeCheck, Check, Copy, Gamepad2, Instagram, Shield, Trophy, X } from 'lucide-react';

export default function LivePreviewPanel({
  isOpen,
  styleItem,
  rawText,
  isCopied,
  onCopy,
  onClose,
}) {
  if (!isOpen) return null;

  const previewText = styleItem?.output || rawText || 'StylizeText';
  const styleName = styleItem?.name || 'Default Preview';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#090E1A]/70 backdrop-blur-sm transition-opacity"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
      aria-label="Live social and gaming profile preview"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="animate-drawer-in flex h-full w-full max-w-md flex-col border-l border-[#334155] bg-[#0F172A] shadow-2xl"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#334155] bg-[#1E293B]/90 px-5 py-4 backdrop-blur-md">
          <div>
            <h2 className="text-[16px] font-semibold text-[#F8FAFC]">
              Live Profile Preview
            </h2>
            <p className="text-[12px] text-[#94A3B8]">
              Showing <span className="font-medium text-[#A78BFA]">{styleName}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close live preview"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#334155] text-[#94A3B8] transition-colors hover:border-[#8B5CF6] hover:text-[#F8FAFC]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {/* Active Output Quick Copy */}
          {styleItem && (
            <div className="rounded-2xl border border-[#334155] bg-[#1E293B] p-4 shadow-sm">
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Selected Style
                </span>
                <button
                  type="button"
                  onClick={() => onCopy(styleItem)}
                  className={`btn-shimmer inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[13px] font-semibold transition-colors ${
                    isCopied
                      ? 'bg-[#10B981] text-white'
                      : 'bg-[#8B5CF6] text-white hover:bg-[#7C3AED]'
                  }`}
                >
                  {isCopied ? <Check className="animate-pop h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {isCopied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <p className="fancy-output py-1 text-[16px] text-[#F8FAFC]">
                {previewText}
              </p>
            </div>
          )}

          {/* Instagram Bio Mockup */}
          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              <Instagram className="h-3.5 w-3.5 text-[#A78BFA]" />
              <span>Instagram Bio</span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#334155] bg-[#1E293B] p-5 shadow-md transition-colors hover:border-[#8B5CF6]/60">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#7C3AED] via-[#8B5CF6] to-[#A78BFA] p-[2.5px]">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-[#1E293B] text-lg font-bold text-[#F8FAFC]">
                    ST
                  </div>
                </div>

                <div className="grid flex-1 grid-cols-3 text-center">
                  <div>
                    <div className="text-[15px] font-bold text-[#F8FAFC]">128</div>
                    <div className="text-[11px] text-[#94A3B8]">Posts</div>
                  </div>
                  <div>
                    <div className="text-[15px] font-bold text-[#F8FAFC]">14.8K</div>
                    <div className="text-[11px] text-[#94A3B8]">Followers</div>
                  </div>
                  <div>
                    <div className="text-[15px] font-bold text-[#F8FAFC]">392</div>
                    <div className="text-[11px] text-[#94A3B8]">Following</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-1">
                <div className="flex items-center gap-1 text-[13px] font-semibold text-[#F8FAFC]">
                  <span>@stylizetext.app</span>
                  <BadgeCheck className="h-4 w-4 fill-[#8B5CF6] text-[#1E293B]" />
                </div>
                <p className="fancy-output pt-0.5 text-[14px] font-medium text-[#F8FAFC]">
                  {previewText}
                </p>
                <p className="text-[13px] leading-relaxed text-[#94A3B8]">
                  Digital creator &amp; typography enthusiast. Stand out in every feed ✨
                </p>
                <p className="text-[12px] font-medium text-[#A78BFA]">
                  stylizetext.app
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] py-1.5 text-center text-[13px] font-semibold text-white">
                  Follow
                </div>
                <div className="rounded-xl border border-[#334155] bg-[#0F172A] py-1.5 text-center text-[13px] font-semibold text-[#F8FAFC]">
                  Message
                </div>
              </div>
            </div>
          </section>

          {/* Gaming Profile Mockup */}
          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              <Gamepad2 className="h-3.5 w-3.5 text-[#A78BFA]" />
              <span>Gaming Profile</span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#334155] bg-[#1E293B] text-[#F8FAFC] shadow-lg transition-colors hover:border-[#8B5CF6]/60">
              <div className="relative h-20 bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#4C1D95]">
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#090E1A]/50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#A78BFA] backdrop-blur-sm">
                  <Trophy className="h-3 w-3" />
                  Grandmaster
                </span>
              </div>

              <div className="px-5 pb-5">
                <div className="-mt-8 mb-3 flex items-end justify-between">
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-[#1E293B] bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] text-white shadow-md">
                    <Shield className="h-7 w-7" />
                    <span className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-2 border-[#1E293B] bg-[#10B981]" />
                  </div>
                  <span className="rounded-xl border border-[#334155] bg-[#0F172A] px-2.5 py-1 text-[12px] font-medium text-[#94A3B8]">
                    UID: 5190842731
                  </span>
                </div>

                <div className="space-y-1">
                  <p className="fancy-output py-0.5 text-[16px] font-semibold text-[#F8FAFC]">
                    {previewText}
                  </p>
                  <p className="text-[13px] text-[#94A3B8]">
                    Clan: <span className="font-medium text-[#A78BFA]">NEXUS ESPORTS</span> • Online
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-[#334155] bg-[#0F172A] p-3 text-center">
                  <div>
                    <div className="text-[14px] font-bold text-[#F8FAFC]">4.82</div>
                    <div className="text-[10px] uppercase tracking-wider text-[#94A3B8]">K/D</div>
                  </div>
                  <div>
                    <div className="text-[14px] font-bold text-[#10B981]">68%</div>
                    <div className="text-[10px] uppercase tracking-wider text-[#94A3B8]">Win Rate</div>
                  </div>
                  <div>
                    <div className="text-[14px] font-bold text-[#A78BFA]">Lvl 74</div>
                    <div className="text-[10px] uppercase tracking-wider text-[#94A3B8]">Tier</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <p className="text-center text-[12px] text-[#94A3B8]">
            Click the eye icon or copy any font card to update this preview.
          </p>
        </div>
      </aside>
    </div>
  );
}
