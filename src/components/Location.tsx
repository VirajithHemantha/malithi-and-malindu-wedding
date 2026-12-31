import React from 'react';
import { motion } from 'motion/react';
import { Clock, MapPin, Navigation } from 'lucide-react';
import { mapEmbedUrl, mapLinkUrl, poruwa } from '../config';

export const Location: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 relative">
      {/* Decorative Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-radial from-brand-beige/20 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="text-center mb-14 sm:mb-20">
        <span className="text-brand-beige-deep uppercase tracking-[0.5em] text-[10px] sm:text-[11px] font-bold drop-shadow-sm mb-6 block">
          The Venue
        </span>
        <h2 className="text-5xl sm:text-6xl font-display text-stone-800 leading-tight drop-shadow-sm">
          Where We <span className="italic font-light text-brand-beige-deep">Celebrate</span>
        </h2>
      </div>

      <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="flex flex-col bg-white/90 rounded-[2.5rem] shadow-[0_30px_60px_rgba(176,137,104,0.15)] border border-brand-beige/30 overflow-hidden"
          >
            <div className="h-2 bg-gradient-to-r from-brand-champagne via-brand-beige to-brand-beige-deep" />

            <iframe
              title={`${poruwa.venue} location`}
              src={mapEmbedUrl(poruwa.mapQuery)}
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-72 sm:h-80"
            />

            <div className="flex flex-col flex-1 items-center text-center p-8 sm:p-10">
              <h3 className="text-3xl sm:text-4xl font-display text-stone-800 mb-4">{poruwa.title}</h3>
              <p className="flex items-center gap-2 font-serif text-lg text-brand-beige-deep mb-4">
                <Clock className="w-4 h-4 flex-shrink-0" />
                {poruwa.time}
              </p>
              <p className="text-xl sm:text-2xl font-serif text-stone-800 mb-2">{poruwa.venue}</p>
              <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-medium text-stone-500 mb-8">
                <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                {poruwa.area}
              </p>
              <a
                href={mapLinkUrl(poruwa.mapQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-3 bg-stone-800 text-brand-champagne px-8 py-4 rounded-full font-sans tracking-[0.2em] text-xs uppercase hover:bg-stone-900 transition-all duration-300 active:scale-95"
              >
                <Navigation className="w-4 h-4 text-brand-gold" />
                Open Live Location
              </a>
            </div>
          </motion.div>
      </div>
    </div>
  );
};
