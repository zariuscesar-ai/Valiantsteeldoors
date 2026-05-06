import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Shield, Truck, Award } from 'lucide-react';
import BrandingLegend from '@/components/BrandingLegend';

const Footer = () => {
  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/shop', label: 'Shop' },
  ];

  return (
    <footer className="charcoal-bg border-t steel-border mt-20 relative z-10">
      <div className="container mx-auto px-4 py-8 md:py-12">
        
        {/* Centered Branding Legend */}
        <BrandingLegend />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-[#A8A8A8] to-[#8B6F47] flex items-center justify-center font-bold text-[#2C2C2C] text-lg rounded-sm">
                V
              </div>
              <div>
                <p className="text-base font-bold text-white tracking-wide">Valiant Steel Doors</p>
                <p className="text-[10px] steel-text tracking-widest">& DESIGNS</p>
              </div>
            </div>
            <p className="text-xs steel-text leading-relaxed mb-4">
              Premium steel doors and custom metalwork designs. Industrial strength meets architectural elegance.
            </p>
          </div>

          <div>
            <span className="block text-white font-bold mb-4 tracking-wide uppercase text-[11px]">Contact Us</span>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 wood-accent mt-0.5 flex-shrink-0" />
                <span className="text-xs steel-text hover:text-white transition-colors cursor-pointer font-sans">(214) 447-8919</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 wood-accent mt-0.5 flex-shrink-0" />
                <span className="text-xs steel-text hover:text-white transition-colors cursor-pointer">info@valiantsteel.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 wood-accent mt-0.5 flex-shrink-0" />
                <span className="text-xs steel-text">Dallas shop</span>
              </div>
            </div>
          </div>

          <div>
            <span className="flex items-center gap-2 text-white font-bold mb-4 tracking-wide uppercase text-[11px]">
              Quick Links
            </span>
            <div className="space-y-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block text-xs steel-text hover:text-white hover:translate-x-1 transition-all duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-white font-bold mb-4 tracking-wide uppercase text-[11px]">Trust & Quality</span>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Shield className="h-4 w-4 steel-text mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-white">Industrial Grade</p>
                  <p className="text-[10px] steel-text mt-0.5">High-gauge steel construction</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Truck className="h-4 w-4 steel-text mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-white">White Glove Delivery</p>
                  <p className="text-[10px] steel-text mt-0.5">Professional delivery service</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award className="h-4 w-4 steel-text mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-white">Certified Quality</p>
                  <p className="text-[10px] steel-text mt-0.5">Security tested</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#A8A8A8]/10 pt-6 mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col md:flex-row items-center gap-2 text-[10px] uppercase tracking-wider steel-text">
            <span>© {new Date().getFullYear()} Valiant Steel Doors & Designs. All rights reserved.</span>
            <span className="hidden md:block text-[#8B6F47]/40">|</span>
            <span className="font-semibold text-white/80">Part of the Eagles Glass Inc family</span>
          </div>
          <div className="flex gap-4">
            <span className="text-[10px] uppercase tracking-wider steel-text hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="text-[10px] uppercase tracking-wider steel-text hover:text-white cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;