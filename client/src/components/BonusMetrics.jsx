import React from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon, Link as LinkIcon, ExternalLink, Share2, Globe2, Sparkles, Shield, Code, Smartphone } from 'lucide-react';

export const BonusMetrics = ({ data }) => {
  if (!data) return null;

  const extraItems = [
    {
      title: 'Total Images',
      value: data.totalImages ?? 0,
      sub: `${data.missingAltImages ?? 0} missing alt text`,
      icon: ImageIcon,
      color: 'text-indigo-500 bg-indigo-500/10',
    },
    {
      title: 'Internal Links',
      value: data.internalLinks ?? 0,
      sub: 'Same domain links',
      icon: LinkIcon,
      color: 'text-blue-500 bg-blue-500/10',
    },
    {
      title: 'External Links',
      value: data.externalLinks ?? 0,
      sub: 'Outbound links',
      icon: ExternalLink,
      color: 'text-purple-500 bg-purple-500/10',
    },
    {
      title: 'Open Graph Metadata',
      value: data.ogTags?.hasOgTags ? 'Detected ✓' : 'Missing ⚠',
      sub: data.ogTags?.hasOgTags ? 'Social sharing enabled' : 'No og:title / og:image',
      icon: Share2,
      color: data.ogTags?.hasOgTags ? 'text-emerald-500 bg-emerald-500/10' : 'text-amber-500 bg-amber-500/10',
    },
    {
      title: 'Canonical URL',
      value: data.canonical ? 'Present ✓' : 'Not Set',
      sub: data.canonical || 'No rel="canonical" found',
      icon: Shield,
      color: data.canonical ? 'text-emerald-500 bg-emerald-500/10' : 'text-slate-500 bg-slate-500/10',
      isTruncated: true,
    },
    {
      title: 'Favicon Icon',
      value: data.favicon ? 'Detected ✓' : 'Missing',
      sub: data.favicon || 'Standard favicon',
      icon: Globe2,
      color: 'text-cyan-500 bg-cyan-500/10',
      faviconSrc: data.favicon,
    },
    {
      title: 'Document Charset',
      value: data.charset || 'UTF-8',
      sub: 'Text encoding format',
      icon: Code,
      color: 'text-slate-500 bg-slate-500/10',
    },
    {
      title: 'Document Language',
      value: data.language || 'Not specified',
      sub: 'HTML lang attribute',
      icon: Globe2,
      color: 'text-teal-500 bg-teal-500/10',
    },
    {
      title: 'Viewport Meta Tag',
      value: data.viewport ? 'Mobile Optimized' : 'Missing',
      sub: data.viewport || 'No viewport tag detected',
      icon: Smartphone,
      color: data.viewport ? 'text-emerald-500 bg-emerald-500/10' : 'text-rose-500 bg-rose-500/10',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      class="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 shadow-xl space-y-6"
    >
      <div class="flex items-center gap-3">
        <div class="p-2.5 rounded-2xl bg-purple-600 text-white shadow-md shadow-purple-500/25">
          <Sparkles class="w-6 h-6" />
        </div>
        <div>
          <h3 class="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
            Advanced Technical & Meta Inspection
          </h3>
          <p class="text-xs text-slate-500 dark:text-slate-400">
            Deep DOM parameters, canonical signals, links distribution, and open graph metrics
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {extraItems.map((item, idx) => {
          const IconComp = item.icon;
          return (
            <motion.div
              key={idx}
              whileHover={{ y: -3 }}
              class="p-4 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800/70 shadow-sm flex items-start gap-3.5"
            >
              <div class={`p-2.5 rounded-xl ${item.color} flex-shrink-0 flex items-center justify-center`}>
                {item.faviconSrc ? (
                  <img
                    src={item.faviconSrc}
                    alt="Favicon"
                    class="w-5 h-5 object-contain"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.style.display = 'none';
                    }}
                  />
                ) : (
                  <IconComp class="w-5 h-5" />
                )}
              </div>

              <div class="space-y-1 min-w-0 flex-1">
                <p class="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {item.title}
                </p>
                <p class="text-base font-bold text-slate-900 dark:text-white truncate">
                  {item.value}
                </p>
                <p class={`text-[11px] text-slate-500 dark:text-slate-400 ${item.isTruncated ? 'truncate' : ''}`}>
                  {item.sub}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
