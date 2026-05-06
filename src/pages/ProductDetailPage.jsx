import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getProduct, getProductQuantities, formatCurrency } from '@/api/EcommerceApi';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/hooks/use-toast';
import { ShoppingCart, Loader2, ArrowLeft, CheckCircle, Minus, Plus, XCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductImageWithWatermark from '@/components/ProductImageWithWatermark';

const placeholderImage = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzc0MTUxIi8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzlDQTNBRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pgo8L3N2Zz4K";

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedAddOns, setSelectedAddOns] = useState({});
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = useCallback(async () => {
    if (product && selectedVariant) {
      const availableQuantity = selectedVariant.inventory_quantity;
      try {
        await addToCart(product, selectedVariant, quantity, availableQuantity, selectedAddOns);
        toast({
          title: "Added to Cart! 🛒",
          description: `${quantity} x ${product.title} (${selectedVariant.title}) added.`,
        });
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Oh no! Something went wrong.",
          description: error.message,
        });
      }
    }
  }, [product, selectedVariant, quantity, selectedAddOns, addToCart, toast]);

  const handleQuantityChange = useCallback((amount) => {
    setQuantity(prevQuantity => {
        const newQuantity = prevQuantity + amount;
        if (newQuantity < 1) return 1;
        return newQuantity;
    });
  }, []);

  const handlePrevImage = useCallback(() => {
    if (product?.images?.length > 1) {
      setCurrentImageIndex(prev => prev === 0 ? product.images.length - 1 : prev - 1);
    }
  }, [product?.images?.length]);

  const handleNextImage = useCallback(() => {
    if (product?.images?.length > 1) {
      setCurrentImageIndex(prev => prev === product.images.length - 1 ? 0 : prev + 1);
    }
  }, [product?.images?.length]);

  const handleVariantSelect = useCallback((variant) => {
    setSelectedVariant(variant);

    if (variant.image_url && product?.images?.length > 0) {
      const imageIndex = product.images.findIndex(image => image.url === variant.image_url);
      if (imageIndex !== -1) {
        setCurrentImageIndex(imageIndex);
      }
    }
  }, [product?.images]);

  const handleAddOnSelect = useCallback((choiceId, optionId) => {
    setSelectedAddOns(prev => ({
      ...prev,
      [choiceId]: optionId
    }));
  }, []);

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        setLoading(true);
        setError(null);
        const fetchedProduct = await getProduct(id);

        try {
          const quantitiesResponse = await getProductQuantities({
            fields: 'inventory_quantity',
            product_ids: [fetchedProduct.id]
          });

          const variantQuantityMap = new Map();
          quantitiesResponse.variants.forEach(variant => {
            variantQuantityMap.set(variant.id, variant.inventory_quantity);
          });

          const productWithQuantities = {
            ...fetchedProduct,
            variants: fetchedProduct.variants.map(variant => ({
              ...variant,
              inventory_quantity: variantQuantityMap.get(variant.id) ?? variant.inventory_quantity
            }))
          };

          setProduct(productWithQuantities);

          if (productWithQuantities.variants && productWithQuantities.variants.length > 0) {
            setSelectedVariant(productWithQuantities.variants[0]);
          }
          
          if (productWithQuantities.choices) {
            const initialAddOns = {};
            productWithQuantities.choices.forEach(choice => {
              if (choice.options && choice.options.length > 0) {
                initialAddOns[choice.id] = choice.options[0].id;
              }
            });
            setSelectedAddOns(initialAddOns);
          }

        } catch (quantityError) {
          throw quantityError;
        }
      } catch (err) {
        setError(err.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    fetchProductData();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <Loader2 className="h-16 w-16 text-primary animate-spin" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <Link to="/shop" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6">
          <ArrowLeft size={16} />
          Go back
        </Link>
        <div className="text-center text-destructive p-8 bg-white border border-border rounded-2xl shadow-sm">
          <XCircle className="mx-auto h-16 w-16 mb-4" />
          <p className="mb-6 font-medium">Error loading product: {error}</p>
        </div>
      </div>
    );
  }

  const basePriceCents = selectedVariant?.sale_price_in_cents ?? selectedVariant?.price_in_cents ?? 0;
  
  let addOnTotalCents = 0;
  if (product.choices) {
    Object.entries(selectedAddOns).forEach(([choiceId, optionId]) => {
      const choice = product.choices.find(c => c.id === choiceId);
      if (choice) {
        const option = choice.options?.find(o => o.id === optionId);
        if (option && option.price_in_cents) {
          addOnTotalCents += option.price_in_cents;
        }
      }
    });
  }

  const totalPriceCents = basePriceCents + addOnTotalCents;
  const currencyInfo = selectedVariant?.currency_info;
  const displayTotalPrice = formatCurrency(totalPriceCents, currencyInfo);

  const availableStock = selectedVariant ? selectedVariant.inventory_quantity : 0;
  const isStockManaged = selectedVariant?.manage_inventory ?? false;
  const canAddToCart = !isStockManaged || quantity <= availableStock;

  const currentImage = product.images?.[currentImageIndex];
  const hasMultipleImages = (product.images?.length || 0) > 1;

  return (
    <>
      <Helmet>
        <title>{product.title} - Valiant Steel Doors</title>
        <meta name="description" content={product.description?.substring(0, 160) || product.title} />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Link to="/shop" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6 font-medium">
          <ArrowLeft size={16} />
          Back to Store
        </Link>
        
        {/* Main Product Card with white background */}
        <div className="grid lg:grid-cols-2 gap-12 bg-white border border-border/60 p-6 md:p-10 rounded-3xl shadow-xl shadow-gray-200/50">
          {/* Images Section */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="relative flex flex-col">
            <div className="rounded-2xl border border-border/40 product-img-wrapper group relative bg-white overflow-hidden">
              <ProductImageWithWatermark
                src={!currentImage?.url ? placeholderImage : currentImage.url}
                alt={product.title}
                useMagnifier={true}
                className="product-img-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.02]"
              />

              {hasMultipleImages && (
                <>
                  <Button
                    onClick={handlePrevImage}
                    variant="secondary"
                    size="icon"
                    className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full shadow-md opacity-0 group-hover:opacity-90 hover:!opacity-100 z-10 transition-opacity bg-white/80 backdrop-blur-sm border-border/50 text-foreground"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={20} />
                  </Button>
                  <Button
                    onClick={handleNextImage}
                    variant="secondary"
                    size="icon"
                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full shadow-md opacity-0 group-hover:opacity-90 hover:!opacity-100 z-10 transition-opacity bg-white/80 backdrop-blur-sm border-border/50 text-foreground"
                    aria-label="Next image"
                  >
                    <ChevronRight size={20} />
                  </Button>
                </>
              )}

              {product.ribbon_text && (
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-sm font-bold px-4 py-1.5 rounded-full shadow-sm z-10 pointer-events-none uppercase tracking-wider">
                  {product.ribbon_text}
                </div>
              )}
            </div>

            {hasMultipleImages && (
              <div className="flex gap-3 mt-4 overflow-x-auto pb-2 custom-scrollbar">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all bg-white flex items-center justify-center p-1.5 ${
                      index === currentImageIndex ? 'border-primary ring-2 ring-primary/20 shadow-md' : 'border-border/30 hover:border-border shadow-sm'
                    }`}
                  >
                    <img
                      src={!image.url ? placeholderImage : image.url}
                      alt={`${product.title} thumbnail ${index + 1}`}
                      className="w-full h-full object-contain mix-blend-multiply drop-shadow-sm"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Details Section - White Background theme */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.1 }} className="flex flex-col">
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">{product.title}</h1>
            
            {product.subtitle && (
              <p className="text-lg text-gray-600 font-medium mb-4">{product.subtitle}</p>
            )}

            {/* Prominent Price Display - Updated for white theme */}
            <div className="flex flex-col mb-8 bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-inner">
              <span className="text-xs font-bold text-gray-500 mb-1 uppercase tracking-widest">Pricing Overview</span>
              <div className="flex items-baseline gap-3">
                <span className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter">
                  {displayTotalPrice}
                </span>
                {selectedVariant?.sale_price_in_cents && !addOnTotalCents && (
                  <span className="text-xl text-gray-400 line-through decoration-gray-300 font-medium">
                    {selectedVariant?.price_formatted}
                  </span>
                )}
              </div>
              {addOnTotalCents > 0 && (
                <div className="text-xs text-gray-500 mt-2 flex items-center gap-2 font-semibold">
                  <span className="bg-white px-2 py-0.5 rounded border border-gray-200">Base: {formatCurrency(basePriceCents, currencyInfo)}</span>
                  <Plus size={10} className="text-gray-300" />
                  <span className="bg-white px-2 py-0.5 rounded border border-gray-200">Options: {formatCurrency(addOnTotalCents, currencyInfo)}</span>
                </div>
              )}
            </div>

            <div className="prose prose-sm md:prose-base text-gray-700 mb-8 leading-relaxed max-w-none" dangerouslySetInnerHTML={{ __html: product.description }} />

            {/* Variants Selection */}
            {product.variants.length > 1 && (
              <div className="mb-8">
                <h3 className="text-xs font-bold text-gray-900 mb-3 uppercase tracking-widest">Configuration Options</h3>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map(variant => (
                    <Button
                      key={variant.id}
                      variant={selectedVariant?.id === variant.id ? 'default' : 'outline'}
                      onClick={() => handleVariantSelect(variant)}
                      className={`transition-all rounded-lg font-bold px-5 ${
                        selectedVariant?.id === variant.id 
                          ? 'bg-gray-900 text-white shadow-md' 
                          : 'bg-white border-gray-200 text-gray-700 hover:border-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      {variant.title}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Add-ons / Choices UI */}
            {product.choices && product.choices.length > 0 && (
              <div className="mb-8 space-y-5">
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest">Custom Specifications</h3>
                {product.choices.map(choice => (
                  <div key={choice.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                    <div className="py-3 px-5 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                      <span className="text-sm font-bold text-gray-900 uppercase tracking-wide">{choice.title}</span>
                      <span className="text-[10px] bg-gray-200 text-gray-600 px-2 py-0.5 rounded font-black">SELECT ONE</span>
                    </div>
                    <div className="p-4 bg-white">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {choice.options?.map(option => {
                          const isSelected = selectedAddOns[choice.id] === option.id;
                          return (
                            <div 
                              key={option.id}
                              onClick={() => handleAddOnSelect(choice.id, option.id)}
                              className={`flex justify-between items-center p-3 rounded-xl border-2 cursor-pointer transition-all ${
                                isSelected 
                                  ? 'border-gray-900 bg-gray-50/50 shadow-sm' 
                                  : 'border-gray-100 bg-white hover:border-gray-300 hover:bg-gray-50/30'
                              }`}
                            >
                              <span className={`text-sm font-bold ${isSelected ? 'text-gray-900' : 'text-gray-600'}`}>
                                {option.title}
                              </span>
                              {option.price_in_cents > 0 && (
                                <span className={`text-xs font-black ${isSelected ? 'text-gray-900' : 'text-gray-400'}`}>
                                  +{formatCurrency(option.price_in_cents, currencyInfo)}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quantity and Cart */}
            <div className="mt-auto border-t border-gray-100 pt-8">
              <div className="flex flex-col sm:flex-row items-center gap-4 mb-5">
                <div className="flex items-center border-2 border-gray-100 rounded-xl bg-gray-50/50 p-1 w-full sm:w-auto justify-between shadow-inner">
                  <Button 
                    onClick={() => handleQuantityChange(-1)} 
                    variant="ghost" 
                    size="icon" 
                    className="h-10 w-10 text-gray-900 hover:bg-white hover:shadow-sm rounded-lg transition-all"
                  >
                    <Minus size={16} />
                  </Button>
                  <span className="w-12 text-center text-gray-900 font-black text-lg">{quantity}</span>
                  <Button 
                    onClick={() => handleQuantityChange(1)} 
                    variant="ghost" 
                    size="icon" 
                    className="h-10 w-10 text-gray-900 hover:bg-white hover:shadow-sm rounded-lg transition-all"
                  >
                    <Plus size={16} />
                  </Button>
                </div>
                
                <Button 
                  onClick={handleAddToCart} 
                  size="lg" 
                  className="flex-1 w-full font-black text-sm h-14 bg-gray-900 text-white hover:bg-black rounded-xl shadow-lg transition-all active:scale-[0.98] uppercase tracking-widest" 
                  disabled={!canAddToCart || !product.purchasable}
                >
                  <ShoppingCart className="mr-3 h-5 w-5" /> 
                  Add to Cart • {displayTotalPrice}
                </Button>
              </div>

              {/* Stock Status */}
              <div className="flex justify-center sm:justify-start">
                {isStockManaged && canAddToCart && product.purchasable && (
                  <p className="text-xs text-emerald-600 font-bold flex items-center gap-1.5 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                    <CheckCircle size={14} /> Ready for Dispatch • {availableStock} In Stock
                  </p>
                )}

                {isStockManaged && !canAddToCart && product.purchasable && (
                   <p className="text-xs text-red-600 font-bold flex items-center gap-1.5 bg-red-50 px-3 py-1 rounded-full border border-red-100">
                    <XCircle size={14} /> Allocation Exhausted • Only {availableStock} left
                  </p>
                )}

                {!product.purchasable && (
                    <p className="text-xs text-gray-600 font-bold flex items-center gap-1.5 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
                      <XCircle size={14} /> Currently Unavailable for Purchase
                    </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Optional: Additional Product Info section with white background */}
        <div className="mt-12 grid md:grid-cols-3 gap-8">
           <div className="bg-white p-6 rounded-2xl border border-border/60 shadow-sm">
              <h4 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-widest">Premium Quality</h4>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">Every Valiant door is crafted from high-grade reinforced steel, designed to withstand extreme forces while maintaining impeccable aesthetic appeal.</p>
           </div>
           <div className="bg-white p-6 rounded-2xl border border-border/60 shadow-sm">
              <h4 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-widest">Secure Delivery</h4>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">We offer white-glove delivery and professional installation services to ensure your high-security entry system is fitted to factory standards.</p>
           </div>
           <div className="bg-white p-6 rounded-2xl border border-border/60 shadow-sm">
              <h4 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-widest">Lifetime Support</h4>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">Purchase with confidence knowing your security investment is backed by our dedicated technical support team and structural warranty.</p>
           </div>
        </div>
      </div>
    </>
  );
}

export default ProductDetailPage;