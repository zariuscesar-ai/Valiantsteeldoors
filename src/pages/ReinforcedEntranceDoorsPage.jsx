import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import ProductsList from '@/components/ProductsList';
import CategoryBreadcrumb from '@/components/CategoryBreadcrumb';

const ReinforcedEntranceDoorsPage = () => {
  return (
    <>
      <Helmet>
        <title>Reinforced Entrance Doors - Valiant Steel Doors & Designs</title>
        <meta name="description" content="Industrial-grade reinforced entrance doors combining maximum security with architectural elegance. Custom steel security doors for residential and commercial applications." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <div className="relative py-24 md:py-32 border-b border-border bg-card">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <CategoryBreadcrumb categoryName="Reinforced Entrance Doors" />
              <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 tracking-tight mt-4">
                Reinforced Entrance Doors
              </h1>
              <div className="w-20 h-1.5 bg-primary mb-8 rounded-full"></div>
              <p className="text-xl md:text-2xl font-medium text-muted-foreground mb-4">
                Security & Industrial Elegance
              </p>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Maximum security reinforced entrance doors engineered with industrial-grade steel. 
                Perfect for high-security residences, commercial buildings, and protected entryways 
                where structural integrity meets refined design.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">
          <ProductsList semanticCategory="reinforced" />
        </div>
      </div>
    </>
  );
};

export default ReinforcedEntranceDoorsPage;