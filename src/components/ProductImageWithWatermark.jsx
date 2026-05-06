import React from 'react';
import ImageMagnifier from '@/components/ImageMagnifier';

const ProductImageWithWatermark = ({ src, alt, className, useMagnifier = false }) => {
  return (
    <div className="relative w-full h-full flex items-center justify-center group">
      {useMagnifier ? (
        <ImageMagnifier src={src} alt={alt} className={className} />
      ) : (
        <img src={src} alt={alt} className={className} />
      )}
      
      {/* Watermark Overlay */}
      <div className="watermark-container">
        <span className="watermark-text">VALIANT</span>
      </div>
    </div>
  );
};

export default ProductImageWithWatermark;