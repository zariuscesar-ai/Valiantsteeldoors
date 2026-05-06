import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import ProductsList from '@/components/ProductsList';
import CategoryBreadcrumb from '@/components/CategoryBreadcrumb';

const ClassicStyleDoorsPage = () => {
  const pageTitle = "Classic Style Doors";

  return (
    <>
      <Helmet>
        <title>{pageTitle} - Valiant Steel Doors & Designs</title>
        <meta name="description" content="Timeless classic style steel doors combining traditional aesthetics with modern security features and durability." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <div className="relative h-[450px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1517582083955-442886f4327a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Beautiful classic style entrance door"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 container mx-auto px-4 flex flex-col justify-center max-w-3xl"
          >
            <CategoryBreadcrumb categoryName={pageTitle} />
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 mt-4">
              {pageTitle}
            </h1>
            <p className="text-xl text-primary font-semibold mb-4">Timeless Elegance & Security</p>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Discover our collection of {pageTitle.toLowerCase()} that perfectly blend traditional architectural elements with uncompromising modern steel security.
            </p>
          </motion.div>
        </div>

        <div className="container mx-auto px-4 py-16">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Explore {pageTitle}</h2>
            <div className="w-20 h-1 bg-primary rounded-full"></div>
          </div>

          <ProductsList semanticCategory="classic" />
        </div>
      </div>
    </>
  );
};

export default ClassicStyleDoorsPage;