import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import ProductsList from '@/components/ProductsList';
import CategoryBreadcrumb from '@/components/CategoryBreadcrumb';

const InteriorPartitionsPage = () => {
  return (
    <>
      <Helmet>
        <title>Interior Partitions - Valiant Steel Doors & Designs</title>
        <meta name="description" content="Custom steel and glass interior partitions. Sliding doors, swing doors, and room dividers with premium metalwork and glass integration." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <div className="relative py-24 md:py-32 bg-card border-b border-border">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <CategoryBreadcrumb categoryName="Interior Partitions" />
              <span className="text-xs font-bold tracking-[0.3em] text-primary uppercase mb-4 block mt-4">
                Architectural Glass & Steel
              </span>
              <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 tracking-tight">
                Interior Partitions
              </h1>
              <div className="w-20 h-1.5 bg-primary mb-8 rounded-full"></div>
              <p className="text-xl md:text-2xl text-muted-foreground font-medium mb-4">
                Sliding & Swing with Glass Integration
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                Sophisticated interior dividers featuring precision-engineered steel frames with premium glass panels. Perfect for creating distinct spaces while maintaining an open, modern aesthetic and natural light flow.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-2">Our Partition Systems</h2>
            <p className="text-muted-foreground">Explore our range of custom-fabricated interior solutions.</p>
          </div>
          
          <ProductsList semanticCategory="partition" />
        </div>
      </div>
    </>
  );
};

export default InteriorPartitionsPage;