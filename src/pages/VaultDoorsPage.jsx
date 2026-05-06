import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import ProductsList from '@/components/ProductsList';
import CategoryBreadcrumb from '@/components/CategoryBreadcrumb';

const VaultDoorsPage = () => {
  return (
    <>
      <Helmet>
        <title>Vault Reinforced Doors - Valiant Steel Doors & Designs</title>
        <meta name="description" content="Industrial-grade vault doors combining maximum security with architectural elegance. Custom steel vault doors for residential and commercial applications." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <div className="relative h-[450px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1675898001111-a792ccfd5b37"
            alt="Vault reinforced steel door with industrial security features"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 container mx-auto px-4 flex flex-col justify-center max-w-3xl"
          >
            <CategoryBreadcrumb categoryName="Vault Doors" />
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 mt-4">
              Vault Reinforced Doors
            </h1>
            <p className="text-xl text-primary font-semibold mb-4">Security & Industrial Elegance</p>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Maximum security vault doors engineered with industrial-grade steel. Perfect for safes, gun rooms, wine cellars, and high-security storage applications.
            </p>
          </motion.div>
        </div>

        <div className="container mx-auto px-4 py-16">
          <ProductsList categoryId="vault-doors" />
        </div>
      </div>
    </>
  );
};

export default VaultDoorsPage;