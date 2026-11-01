import React from 'react';
import { ShieldAlert, Check, X, ShieldCheck } from 'lucide-react';

export default function SecurityComparison() {
  const comparisonRows = [
    {
      feature: 'Secret PIN / Passcode Lock',
      publicSocial: 'No (Public or generic view)',
      cloudDrive: 'No (Anyone with link views all files)',
      wishVault: 'Yes (Custom PIN required to decrypt)',
      isHighlight: true
    },
    {
      feature: 'Auto-Destruct & Permanent Purge',
      publicSocial: 'No (Photos remain permanently stored)',
      cloudDrive: 'No (Stays until manual deletion)',
      wishVault: 'Yes (Automated server wipe in 24h / 7d / 30d)',
      isHighlight: true
    },
    {
      feature: 'Search Engine & Google Crawler Protection',
      publicSocial: 'No (Frequently crawled or indexed)',
      cloudDrive: 'Mixed (Can be exposed if set public)',
      wishVault: '100% Blocked with noindex and 256-bit hash tokens',
      isHighlight: false
    },
    {
      feature: 'Zero AI Model Training Guarantee',
      publicSocial: 'No (Terms often grant AI training rights)',
      cloudDrive: 'Depends on provider terms',
      wishVault: 'Guaranteed 0% training, 0% third-party sharing',
      isHighlight: true
    },
    {
      feature: 'Cinematic Atmosphere (Confetti, Themes, Music)',
      publicSocial: 'Standard compressed feed post',
      cloudDrive: 'Boring folder grid with raw files',
      wishVault: 'Bespoke themes, dynamic music, bursting confetti',
      isHighlight: false
    },
    {
      feature: 'Anti-Misuse / Right-Click & Scraping Guard',
      publicSocial: 'No (Easily screenshotted or scraped)',
      cloudDrive: 'No (Direct downloads allowed)',
      wishVault: 'Active anti-scraping and signed ephemeral streams',
      isHighlight: false
    }
  ];

  return (
    <section className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Why Not Just Use Regular Social Media or Drive Links?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
            Comparing Your Privacy & Experience
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            See how WishVault stands apart from casual social media posts and dry cloud storage folders.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="glass-panel rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/80 text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  <th className="py-4 px-6">Safety & Experience Dimension</th>
                  <th className="py-4 px-6 text-slate-400">Social Media Stories</th>
                  <th className="py-4 px-6 text-slate-400">Public Cloud Drive</th>
                  <th className="py-4 px-6 text-emerald-400 bg-emerald-500/10 border-x border-emerald-500/20">
                    <div className="flex items-center gap-1.5 font-bold">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>WishVault</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-sm">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-900/40 transition-colors">
                    <td className="py-4 px-6 font-semibold text-white">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 text-slate-400 text-xs sm:text-sm">
                      <div className="flex items-center gap-2">
                        <X className="w-4 h-4 text-rose-500 shrink-0" />
                        <span>{row.publicSocial}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-400 text-xs sm:text-sm">
                      <div className="flex items-center gap-2">
                        <X className="w-4 h-4 text-amber-500 shrink-0" />
                        <span>{row.cloudDrive}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-emerald-300 font-medium text-xs sm:text-sm bg-emerald-500/5 border-x border-emerald-500/20">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{row.wishVault}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
