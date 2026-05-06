import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Award, PenTool, Image as ImageIcon, Lock, Hammer, Maximize, AlertOctagon, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SecurityStatement from '@/components/SecurityStatement';

const HomePage = () => {
  const navigate = useNavigate();

  const categories = [{
    title: 'Reinforced Entrance Doors',
    slug: 'reinforced-entrance-doors',
    description: 'Maximum security with architectural elegance for your main entry',
    image: 'https://horizons-cdn.hostinger.com/ec9c2284-1863-45ce-9413-ee681c5b1637/0562f36f4348f0fab1091d6aefa27ac1.jpg',
    alt: 'Reinforced entrance door with premium security features',
    imageClass: 'object-cover object-center'
  }, {
    title: 'Classic Style Doors',
    slug: 'classic-style-doors',
    description: 'Timeless aesthetics combined with modern structural integrity',
    image: 'https://horizons-cdn.hostinger.com/ec9c2284-1863-45ce-9413-ee681c5b1637/b3cf3fe34d542e4072f5caab5119ab27.jpg',
    alt: 'Classic style steel door with elegant design',
    imageClass: 'object-cover object-center'
  }, {
    title: 'Interior Partitions',
    slug: 'interior-partitions',
    description: 'Modern dividers with glass integration',
    image: 'https://horizons-cdn.hostinger.com/ec9c2284-1863-45ce-9413-ee681c5b1637/4e7d9488686a4ba98daf3eb6be33ec89d.jpg',
    alt: 'Modern interior glass partition wall with black steel frames',
    imageClass: 'object-cover object-center',
    fallbackImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800'
  }, {
    title: 'Custom Designs',
    slug: 'custom-designs',
    description: 'Bespoke metalwork for unique spaces',
    image: 'https://images.unsplash.com/photo-1696846912932-4f4b63321ca7',
    alt: 'Custom bespoke metalwork and door designs',
    imageClass: 'object-cover object-center'
  }];

  const steelAdvantages = [{
    title: 'Multi-Point Locks',
    description: 'Engages at top, middle, and bottom to make prying virtually impossible.',
    icon: <Lock className="w-5 h-5 text-primary" />
  }, {
    title: 'Impact Resistance',
    description: 'High-gauge steel absorbs heavy impacts without buckling or splitting.',
    icon: <Shield className="w-5 h-5 text-primary" />
  }, {
    title: 'Reinforced Frames',
    description: 'Heavy-duty steel frames anchor directly into the surrounding structure.',
    icon: <Maximize className="w-5 h-5 text-primary" />
  }, {
    title: 'Anti-Pry Edges',
    description: 'Recessed edges and tight tolerances eliminate leverage points for tools.',
    icon: <Hammer className="w-5 h-5 text-primary" />
  }, {
    title: 'Drill-Resistant',
    description: 'Hardened steel plates protect lock housings from drilling and snapping.',
    icon: <AlertOctagon className="w-5 h-5 text-primary" />
  }, {
    title: 'Fire & Weather',
    description: 'Superior defense against extreme weather conditions and high fire ratings.',
    icon: <Flame className="w-5 h-5 text-primary" />
  }];

  const handleImageError = (e, fallback) => {
    if (fallback && e.target.src !== fallback) {
      e.target.src = fallback;
    } else {
      e.target.src = 'https://images.unsplash.com/photo-1541123356219-284ebe98ae3b?auto=format&fit=crop&q=80&w=800';
    }
  };

  const handleCategoryClick = (e, slug) => {
    e.preventDefault();
    navigate(`/category/${slug}`);
  };

  return (
    <>
      <Helmet>
        <title>Valiant Steel Doors & Designs - Premium Steel Doors & Custom Metalwork</title>
        <meta name="description" content="Industrial-grade steel doors, reinforced entrance doors, classic style doors, and custom metalwork. Premium security meets architectural elegance." />
      </Helmet>

      {/* Hero Section */}
      <div className="relative min-h-[60vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden bg-white border-b border-gray-200 py-12 md:py-16">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 1
      }} className="relative z-10 text-center px-4 max-w-5xl">
          <motion.h1 initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.2,
          duration: 0.8
        }} className="text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-4 tracking-tight">
            Build Your Strength
          </motion.h1>
          <motion.p initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          delay: 0.4,
          duration: 0.8
        }} className="text-lg md:text-xl text-gray-600 mb-6 max-w-2xl mx-auto">
            Premium steel doors and custom metalwork where industrial strength meets architectural elegance
          </motion.p>
          <motion.div initial={{
          opacity: 0,
          scale: 0.9
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          delay: 0.6,
          duration: 0.5
        }}>
            <Link to="/shop">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground border-none font-bold px-8 py-5 text-lg group transition-all duration-300 rounded-md shadow-lg">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Security Impact Statement */}
      <SecurityStatement />

      {/* Category Tiles Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Our Collections
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {categories.map((category, index) => (
              <motion.div key={category.slug} initial={{
                opacity: 0,
                y: 30
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: true
              }} transition={{
                delay: index * 0.1
              }} className="flex flex-col">
                <div 
                  onClick={(e) => handleCategoryClick(e, category.slug)} 
                  className="group block h-full flex flex-col cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      handleCategoryClick(e, category.slug);
                    }
                  }}
                >
                  {/* Text Section (Above Image) */}
                  <div className="mb-4">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors duration-300">
                      {category.title}
                    </h3>
                    <p className="text-gray-600 text-base md:text-lg mb-2">
                      {category.description}
                    </p>
                    <div className="flex items-center text-primary font-bold transition-colors text-sm md:text-base">
                      View Collection
                      <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </div>
                  </div>

                  {/* Image Section */}
                  <div className="relative h-64 md:h-80 lg:h-96 overflow-hidden rounded-lg shadow-sm border border-gray-100 mt-auto bg-gray-50 flex items-center justify-center">
                    <div className="absolute inset-0 flex items-center justify-center text-gray-300 -z-10">
                      <ImageIcon className="w-12 h-12 opacity-50" />
                    </div>
                    <img src={category.image} alt={category.alt} loading="lazy" decoding="async" onError={e => handleImageError(e, category.fallbackImage)} className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${category.imageClass || 'object-cover object-center'}`} />
                    
                    {/* View Collection Hover Overlay */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                      <span className="bg-white/95 backdrop-blur-sm text-gray-900 font-bold px-6 py-3 rounded-md shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center">
                        View Collection
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} className="flex flex-col items-center p-5 bg-white border border-gray-100 rounded-lg shadow-sm">
              <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Unrivaled Security</h3>
              <p className="text-gray-600 text-sm md:text-base">Industrial-grade materials designed to provide maximum protection for your most valuable spaces.</p>
            </motion.div>
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.1
          }} className="flex flex-col items-center p-5 bg-white border border-gray-100 rounded-lg shadow-sm">
              <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                <PenTool className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Custom Fabrication</h3>
              <p className="text-gray-600 text-sm md:text-base">Tailored metalwork solutions that perfectly align with your unique architectural vision and structural needs.</p>
            </motion.div>
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.2
          }} className="flex flex-col items-center p-5 bg-white border border-gray-100 rounded-lg shadow-sm">
              <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Master Craftsmanship</h3>
              <p className="text-gray-600 text-sm md:text-base">Expert engineering and refined finishing that ensures every piece is both a structural asset and a work of art.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Steel Advantage Section - Compacted */}
      <section className="py-10 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
              The Steel Advantage: Why Wood and FiberGlass Can't Compete
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {steelAdvantages.map((point, index) => <motion.div key={index} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.05
          }} className="bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    {point.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 leading-tight">
                    {point.title}
                  </h3>
                </div>
                <p className="text-sm text-gray-600 leading-snug">
                  {point.description}
                </p>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* Heritage Quality Section */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{
          opacity: 0
        }} whileInView={{
          opacity: 1
        }} viewport={{
          once: true
        }} className="max-w-4xl mx-auto">
            <span className="text-xs font-bold tracking-[0.3em] text-primary uppercase mb-3 block">
              The Valiant Standard
            </span>
            <p className="text-2xl md:text-3xl font-light text-gray-900 leading-tight italic">
              "Valiant Steel Doors and Designs — Engineered for Excellence."
            </p>
            <div className="mt-6 flex justify-center items-center gap-4">
              <div className="h-px w-12 bg-gray-200"></div>
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <div className="h-px w-12 bg-gray-200"></div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default HomePage;