import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, ZoomOut, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ImageMagnifier = ({ src, alt, className }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scale, setScale] = useState(1);

  const handleOpen = () => {
    setIsOpen(true);
    setScale(1);
  };

  const handleClose = () => setIsOpen(false);

  const handleZoomIn = (e) => {
    e.stopPropagation();
    setScale((prev) => Math.min(prev + 0.5, 3));
  };

  const handleZoomOut = (e) => {
    e.stopPropagation();
    setScale((prev) => Math.max(prev - 0.5, 1));
  };

  const handleWheel = useCallback((e) => {
    if (!isOpen) return;
    e.preventDefault();
    if (e.deltaY < 0) {
      setScale((prev) => Math.min(prev + 0.2, 3));
    } else {
      setScale((prev) => Math.max(prev - 0.2, 1));
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('wheel', handleWheel, { passive: false });
    } else {
      document.body.style.overflow = '';
      window.removeEventListener('wheel', handleWheel);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('wheel', handleWheel);
    };
  }, [isOpen, handleWheel]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <img
        src={src}
        alt={alt}
        className={`${className} cursor-zoom-in transition-transform hover:scale-105`}
        onClick={handleOpen}
      />

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={handleClose}
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 text-white hover:bg-white/20 rounded-full z-[110]"
              onClick={(e) => {
                e.stopPropagation();
                handleClose();
              }}
            >
              <X className="w-8 h-8" />
            </Button>

            <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
              <motion.img
                src={src}
                alt={alt}
                drag={scale > 1}
                dragConstraints={{ left: -500, right: 500, top: -500, bottom: 500 }}
                dragElastic={0.1}
                style={{ scale }}
                className={`max-w-[90vw] max-h-[90vh] object-contain ${scale > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'}`}
                onClick={(e) => e.stopPropagation()}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              />
            </div>

            <div 
              className="lightbox-controls"
              onClick={(e) => e.stopPropagation()}
            >
              <Button
                variant="ghost"
                size="icon"
                onClick={handleZoomOut}
                disabled={scale <= 1}
                className="text-white hover:bg-white/20 disabled:opacity-50 h-8 w-8 rounded-full"
              >
                <ZoomOut className="w-5 h-5" />
              </Button>
              
              <span className="text-sm font-medium w-16 text-center tabular-nums">
                {Math.round(scale * 100)}%
              </span>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={handleZoomIn}
                disabled={scale >= 3}
                className="text-white hover:bg-white/20 disabled:opacity-50 h-8 w-8 rounded-full"
              >
                <ZoomIn className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ImageMagnifier;