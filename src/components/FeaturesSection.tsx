import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { 
  Video, Film, Sparkles, Zap, Unlock, Smartphone, 
  ShieldCheck, Infinity as InfinityIcon, Globe, EyeOff 
} from 'lucide-react';

export default function FeaturesSection() {
  const { t } = useTranslation();

  const featuresList = [
    {
      id: 'fb-vids',
      title: t('featVidsTitle', 'Download Facebook Videos'),
      desc: t('featVidsDesc', 'Easily extract and save full-length public videos directly to your device.'),
      icon: Video,
      color: 'from-blue-500/20 to-indigo-500/20',
      iconColor: 'text-blue-500',
    },
    {
      id: 'fb-reels',
      title: t('featReelsTitle', 'Download Facebook Reels'),
      desc: t('featReelsDesc', 'Save highly engaging mobile short reels in crystal-clear MP4 layout.'),
      icon: Film,
      color: 'from-purple-500/20 to-pink-500/20',
      iconColor: 'text-purple-500',
    },
    {
      id: 'hd-quality',
      title: t('featHdTitle', 'HD Quality'),
      desc: t('featHdDesc', 'Enjoy high-definition media downloads including 720p, 1080p where available.'),
      icon: Sparkles,
      color: 'from-amber-500/20 to-orange-500/20',
      iconColor: 'text-amber-500',
    },
    {
      id: 'fast-proc',
      title: t('featFastTitle', 'Fast Processing'),
      desc: t('featFastDesc', 'Instant video metadata extraction and multi-threaded processing speeds.'),
      icon: Zap,
      color: 'from-yellow-500/20 to-amber-500/20',
      iconColor: 'text-yellow-500',
    },
    {
      id: 'no-login',
      title: t('featLoginTitle', 'No Login Required'),
      desc: t('featLoginDesc', 'Keep your private credentials safe. Download without linking accounts.'),
      icon: Unlock,
      color: 'from-emerald-500/20 to-teal-500/20',
      iconColor: 'text-emerald-500',
    },
    {
      id: 'mobile-friend',
      title: t('featMobileTitle', 'Mobile Friendly'),
      desc: t('featMobileDesc', 'Fully responsive interface designed specifically for touch screen efficiency.'),
      icon: Smartphone,
      color: 'from-sky-500/20 to-blue-500/20',
      iconColor: 'text-sky-500',
    },
    {
      id: 'secure-dl',
      title: t('featSecureTitle', 'Secure Downloads'),
      desc: t('featSecureDesc', 'Downloads are proxied through secure cloud containers to mask your IP.'),
      icon: ShieldCheck,
      color: 'from-indigo-500/20 to-violet-500/20',
      iconColor: 'text-indigo-500',
    },
    {
      id: 'unlimit-link',
      title: t('featLimitTitle', 'Unlimited Link Analysis'),
      desc: t('featLimitDesc', 'Analyze as many links as you want to inspect details and previews.'),
      icon: InfinityIcon,
      color: 'from-pink-500/20 to-rose-500/20',
      iconColor: 'text-pink-500',
    },
    {
      id: 'multi-lang',
      title: t('featLangTitle', 'Multi-language Support'),
      desc: t('featLangDesc', 'Accessible layout completely localized in over 10 global languages.'),
      icon: Globe,
      color: 'from-teal-500/20 to-emerald-500/20',
      iconColor: 'text-teal-500',
    },
    {
      id: 'privacy-focus',
      title: t('featPrivacyTitle', 'Privacy Focused'),
      desc: t('featPrivacyDesc', 'Zero trackers, zero cookies, and zero logging of your downloaded links.'),
      icon: EyeOff,
      color: 'from-rose-500/20 to-red-500/20',
      iconColor: 'text-rose-500',
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 mt-24 scroll-mt-24" id="features-section">
      <div className="text-center mb-12">
        <h2 className="font-display text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {t('featSectionHeader', 'Premium Features')}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          {t('featSectionSubtitle', 'Experience the absolute fastest and most secure Facebook media downloader on the web.')}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuresList.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="glass-panel p-6 rounded-3xl border border-slate-100 shadow-md hover:shadow-xl dark:border-slate-800/60 dark:bg-slate-900/40 hover:border-indigo-500/30 transition-all flex flex-col items-start"
            >
              {/* Feature Icon block */}
              <div className={`h-11 w-11 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 backdrop-blur-sm shadow-inner`}>
                <Icon className={`h-5 w-5 ${feature.iconColor}`} />
              </div>
              
              <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base mb-2">
                {feature.title}
              </h3>
              
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
