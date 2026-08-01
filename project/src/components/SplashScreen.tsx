import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Battery, BatteryCharging, Zap } from 'lucide-react';
import { COMPANY } from '@/data/content';

export const SplashScreen: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 900);
    }, 3400);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center gradient-mesh"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          {/* brighten overlay */}
          <motion.div
            className="absolute inset-0 bg-black"
            initial={{ opacity: 0.85 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
          />

          {/* ambient glow */}
          <motion.div
            className="absolute h-[500px] w-[500px] rounded-full bg-primary-400/30 blur-[120px]"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.7 }}
            transition={{ duration: 2, ease: 'easeOut' }}
          />
          <motion.div
            className="absolute h-[300px] w-[300px] rounded-full bg-accent-400/20 blur-[100px]"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1.1, opacity: 0.5 }}
            transition={{ duration: 2.2, ease: 'easeOut', delay: 0.3 }}
          />

          <div className="relative flex flex-col items-center">
            {/* battery icons transforming into power symbol */}
            <div className="relative mb-8 flex items-center gap-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-white/60"
              >
                <Battery className="h-8 w-8" />
              </motion.div>

              {/* center power symbol with electric pulse */}
              <div className="relative">
                <motion.div
                  className="absolute inset-0 -m-6 rounded-full bg-accent-400/40 blur-2xl"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-accent-400 to-accent-600 shadow-glow-gold"
                >
                  <Zap className="h-10 w-10 text-white" fill="white" />
                </motion.div>
                {/* electric pulse svg */}
                <svg className="absolute inset-0 -m-4 h-28 w-28" viewBox="0 0 100 100" fill="none">
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="44"
                    stroke="#D4AF37"
                    strokeWidth="1.5"
                    strokeDasharray="1000"
                    initial={{ strokeDashoffset: 1000, opacity: 0 }}
                    animate={{ strokeDashoffset: 0, opacity: [0, 1, 0] }}
                    transition={{ duration: 2, delay: 0.6, ease: 'easeOut' }}
                  />
                </svg>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.6, rotate: 20 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-white/60"
              >
                <BatteryCharging className="h-8 w-8" />
              </motion.div>
            </div>

            {/* logo text */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="text-center"
            >
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                <span className="text-gradient-gold">AM</span>{' '}
                <span className="text-white">ENTERPRISES</span>
              </h1>
              {/* underline sweep */}
              <motion.div
                className="mx-auto mt-2 h-0.5 bg-gradient-to-r from-transparent via-accent-400 to-transparent"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1, delay: 1.2 }}
              />
            </motion.div>

            {/* tagline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.6 }}
              className="mt-5 max-w-md px-4 text-center text-sm text-white/70 sm:text-base"
            >
              {COMPANY.tagline}
            </motion.p>

            {/* loading bar */}
            <motion.div
              className="mt-8 h-0.5 w-40 overflow-hidden rounded-full bg-white/15"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent-400 to-secondary-400"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.4, delay: 1.8, ease: 'easeInOut' }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
