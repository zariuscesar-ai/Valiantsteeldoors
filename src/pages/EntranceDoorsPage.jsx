import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import ProductsList from '@/components/ProductsList';

const EntranceDoorsPage = () => {
  return (
    <>
      <Helmet>
        <title>Steel Safety Entrance Doors - Valiant Steel Doors & Designs</title>
        <meta name="description" content="Premium steel entrance doors combining security, durability, and stunning curb appeal. Custom designs for residential and commercial properties." />
      </Helmet>

      <div className="min-h-screen">
        <div className="relative h-[400px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1682803254880-3ddf511219df"
            alt="Modern steel safety entrance door with architectural design"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2C2C2C]/95 via-[#2C2C2C]/80 to-transparent" />
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 container mx-auto px-4 flex flex-col justify-center max-w-2xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Steel Safety Entrance Doors
            </h1>
            <p className="text-xl steel-text mb-2">Curb Appeal & Protection</p>
            <p className="text-base steel-text max-w-xl">
              Stunning entrance doors that make a bold first impression while providing superior security. Available in multiple finishes and custom configurations.
            </p>
          </motion.div>
        </div>

        <div className="container mx-auto px-4 py-16">
          <ProductsList category="entrance-doors" />
        </div>
      </div>
    </>
  );
};

export default EntranceDoorsPage;