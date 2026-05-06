import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SecurityStatement = () => {
  return (
    <section className="bg-[#111827] text-white py-20 md:py-28 relative overflow-hidden border-y border-gray-800">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#1e293b] to-transparent opacity-50 pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-8 h-8 text-primary" />
              <span className="text-primary font-bold uppercase tracking-widest text-sm">
                The Security Reality
              </span>
            </div>
            
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8 text-gray-100">
              Most burglars can bypass standard wood or plexiglass doors in <span className="text-primary">under 30 seconds.</span>
            </h2>
            
            <div className="w-24 h-1.5 bg-primary mb-8 rounded-full"></div>
            
            <p className="text-xl md:text-2xl text-gray-400 mb-10 leading-relaxed max-w-3xl">
              Don't compromise on your family's safety or your business's assets. Our reinforced steel doors provide an impenetrable barrier that deters threats before they even try, combining industrial-grade strength with uncompromising architectural beauty.
            </p>
            
            <Link to="/reinforced-entrance-doors">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground border-none font-bold px-8 py-6 text-lg group transition-all duration-300 rounded-md shadow-lg shadow-primary/20">
                Explore Reinforced Steel Doors
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SecurityStatement;