import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.75, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 16 }}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.22 }}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full flex items-center justify-center text-white shadow-[0_10px_28px_rgba(199,43,165,0.38)] hover:shadow-[0_14px_34px_rgba(0,181,217,0.48)] focus:outline-none focus:ring-2 focus:ring-[#00B5D9] focus:ring-offset-2 cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #00B5D9 0%, #C72BA5 65%, #EF55B0 100%)',
          }}
        >
          <ArrowUp className="w-5 h-5 stroke-[2.25]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
