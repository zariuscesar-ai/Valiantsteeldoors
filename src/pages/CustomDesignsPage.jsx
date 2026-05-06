import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import ProductsList from '@/components/ProductsList';
import CategoryBreadcrumb from '@/components/CategoryBreadcrumb';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const CustomDesignsPage = () => {
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    description: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Quote Request Submitted! 📋",
      description: "We'll review your project and contact you within 24-48 hours.",
    });
    setFormData({ name: '', email: '', phone: '', projectType: '', description: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Helmet>
        <title>Custom Designs - Valiant Steel Doors & Designs</title>
        <meta name="description" content="Bespoke metalwork and custom steel fabrication. Patio structures, furniture, firepits, and architectural elements designed to your specifications." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <div className="relative h-[500px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1696846912932-4f4b63321ca7"
            alt="Custom steel patio furniture and outdoor metalwork designs"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 to-background/70" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 container mx-auto px-4 flex flex-col justify-center items-center text-center"
          >
            <div className="w-full max-w-3xl text-left mb-4">
              <CategoryBreadcrumb categoryName="Custom Designs" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6">
              Custom Designs
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
              From patio structures to bespoke furniture and firepits, we bring your vision to life with precision metalwork and exceptional craftsmanship.
            </p>
          </motion.div>
        </div>

        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-foreground mb-6">Request a Custom Quote</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-card border border-border text-foreground rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-card border border-border text-foreground rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-card border border-border text-foreground rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Project Type</label>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-card border border-border text-foreground rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Select project type</option>
                    <option value="patio">Patio Structures</option>
                    <option value="furniture">Custom Furniture</option>
                    <option value="firepit">Firepits & Outdoor Features</option>
                    <option value="architectural">Architectural Elements</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Project Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-card border border-border text-foreground rounded-md focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Tell us about your vision..."
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 text-lg h-auto"
                >
                  <Send className="mr-2 h-5 w-5" />
                  Submit Quote Request
                </Button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">Why Choose Custom?</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Tailored to your exact specifications and space requirements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Choose from premium finishes: matte charcoal, brushed steel, warm wood tones</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Industrial-grade materials built to last generations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Professional design consultation and 3D renderings</span>
                  </li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">Process Timeline</h3>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="text-primary font-bold text-lg">1</div>
                    <div>
                      <p className="font-semibold text-foreground">Consultation</p>
                      <p className="text-sm text-muted-foreground">Review your vision and requirements</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-primary font-bold text-lg">2</div>
                    <div>
                      <p className="font-semibold text-foreground">Design & Quote</p>
                      <p className="text-sm text-muted-foreground">Detailed plans and transparent pricing</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-primary font-bold text-lg">3</div>
                    <div>
                      <p className="font-semibold text-foreground">Fabrication</p>
                      <p className="text-sm text-muted-foreground">Precision metalwork by master craftsmen</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-primary font-bold text-lg">4</div>
                    <div>
                      <p className="font-semibold text-foreground">Installation</p>
                      <p className="text-sm text-muted-foreground">Professional setup and finishing</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Featured Custom Products</h2>
            <ProductsList semanticCategory="custom" />
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomDesignsPage;