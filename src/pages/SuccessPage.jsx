import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Home, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SuccessPage = () => {
  return (
    <>
      <Helmet>
        <title>Order Confirmed - Valiant Steel Doors & Designs</title>
        <meta name="description" content="Thank you for your order. Your premium steel door purchase has been confirmed." />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center px-4 py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl w-full charcoal-bg border steel-border p-8 md:p-12"
        >
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-[#8B6F47] rounded-full mb-6"
            >
              <CheckCircle className="h-12 w-12 text-white" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Order Confirmed!</h1>
            <p className="text-xl steel-text">Thank you for choosing Valiant Steel Doors & Designs</p>
          </div>

          <div className="space-y-6 mb-8">
            <div className="charcoal-bg border steel-border p-6">
              <h2 className="text-xl font-bold text-white mb-4">What Happens Next?</h2>
              <div className="space-y-3 steel-text">
                <div className="flex items-start gap-3">
                  <span className="wood-accent font-bold">1.</span>
                  <p>You'll receive an order confirmation email within the next few minutes.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="wood-accent font-bold">2.</span>
                  <p>Our team will contact you within 24-48 hours to schedule delivery and installation.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="wood-accent font-bold">3.</span>
                  <p>For custom orders, we'll provide detailed fabrication timelines and updates.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="wood-accent font-bold">4.</span>
                  <p>Professional installation teams will ensure perfect fit and finish.</p>
                </div>
              </div>
            </div>

            <div className="charcoal-bg border steel-border p-6">
              <h2 className="text-xl font-bold text-white mb-4">Shipping & Installation</h2>
              <p className="steel-text mb-4">
                Due to the industrial nature and weight of our steel products, specialized delivery and professional installation are included with your purchase.
              </p>
              <ul className="space-y-2 steel-text">
                <li className="flex items-start gap-2">
                  <span className="wood-accent">•</span>
                  <span>White-glove delivery service with advance scheduling</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="wood-accent">•</span>
                  <span>Professional installation by certified technicians</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="wood-accent">•</span>
                  <span>Full inspection and quality assurance upon completion</span>
                </li>
              </ul>
            </div>

            <div className="charcoal-bg border steel-border p-6">
              <h2 className="text-xl font-bold text-white mb-4">Need Assistance?</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 wood-accent" />
                  <div>
                    <p className="text-white font-semibold">Call us</p>
                    <p className="steel-text text-sm">(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 wood-accent" />
                  <div>
                    <p className="text-white font-semibold">Email us</p>
                    <p className="steel-text text-sm">orders@valiantsteel.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Link to="/" className="block">
            <Button className="w-full charcoal-bg steel-border border hover:bg-[#8B6F47] hover:border-[#8B6F47] text-white font-bold py-3">
              <Home className="mr-2 h-5 w-5" />
              Return to Homepage
            </Button>
          </Link>
        </motion.div>
      </div>
    </>
  );
};

export default SuccessPage;