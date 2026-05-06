import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Building } from 'lucide-react';

const BrandingLegend = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="relative overflow-hidden rounded-md bg-[#1a1a1a]/40 backdrop-blur-sm border border-[#A8A8A8]/10 px-4 py-2 mb-8"
    >
      <div className="flex flex-col items-center justify-center text-center gap-3">
        <div className="max-w-xl">
          <motion.p 
            variants={itemVariants}
            className="text-[10px] md:text-xs text-white font-serif tracking-tight"
          >
            Part of the <span className="text-[#8B6F47] font-bold">Eagles Glass Inc</span> family
          </motion.p>
          <motion.p 
            variants={itemVariants}
            className="text-[#A8A8A8] text-[9px] md:text-[10px] leading-tight font-light mt-0.5"
          >
            Combining decades of architectural glass expertise with premium industrial metalwork.
          </motion.p>
        </div>

        <motion.div 
          variants={itemVariants}
          className="flex items-center justify-center gap-4 md:gap-8"
        >
          <div className="flex items-center gap-1.5">
            <Building className="w-2.5 h-2.5 text-[#8B6F47]" />
            <span className="text-[#A8A8A8] text-[9px] uppercase tracking-wider">Heritage</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Shield className="w-2.5 h-2.5 text-[#A8A8A8]" />
            <span className="text-[#A8A8A8] text-[9px] uppercase tracking-wider">Trust</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Award className="w-2.5 h-2.5 text-[#8B6F47]" />
            <span className="text-[#A8A8A8] text-[9px] uppercase tracking-wider">Quality</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default BrandingLegend;