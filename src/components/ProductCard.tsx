import React from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { Star, Plus, SlidersHorizontal, Check, ShieldCheck, Snowflake, Users, Weight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { 
    language, 
    addToCart, 
    cart, 
    setActiveCutModalProduct, 
    setActiveDetailProduct, 
    t 
  } = useApp();

  const cartQuantity = cart
    .filter(item => item.product.id === product.id)
    .reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div 
      id={`product-card-${product.id}`}
      className="group bg-stone-900 border border-stone-800 hover:border-red-600/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative"
    >
      {/* Top badges */}
      <div className="relative h-44 sm:h-48 overflow-hidden bg-stone-950">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
          onClick={() => setActiveDetailProduct(product)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-black/40 pointer-events-none" />

        {/* Badge corner */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
          {product.isBestSeller && (
            <span className="bg-amber-500 text-stone-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-md uppercase tracking-wider">
              {t('BESTSELLER', 'बेस्ट सेलर')}
            </span>
          )}
          {product.isHalal && (
            <span className="bg-emerald-800/90 text-emerald-100 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/40 backdrop-blur-sm">
              ✓ 100% Halal
            </span>
          )}
        </div>

        {/* Temperature indicator */}
        <div className="absolute top-2.5 right-2.5 bg-stone-900/85 backdrop-blur-sm text-cyan-300 text-[10px] font-mono px-2 py-0.5 rounded-full border border-cyan-700/50 flex items-center space-x-1">
          <Snowflake className="w-2.5 h-2.5" />
          <span>{product.temperature.split(' ')[0]}</span>
        </div>

        {/* Rating overlay pill */}
        <div className="absolute bottom-2.5 left-2.5 bg-stone-900/90 backdrop-blur-sm text-stone-200 text-[11px] font-bold px-2 py-0.5 rounded-lg border border-stone-700 flex items-center space-x-1">
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
          <span>{product.rating}</span>
          <span className="text-stone-400 font-normal">({product.reviewCount})</span>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Bone & Meat Info Pill */}
          <div className="flex items-center space-x-2 text-[11px] text-stone-400 mb-1.5">
            <span className="bg-stone-800 text-stone-300 px-1.5 py-0.5 rounded border border-stone-700 font-medium">
              {product.boneType === 'boneless' 
                ? t('100% Boneless', 'बोनलेस') 
                : product.boneType === 'bone_in' 
                ? t('Bone-In', 'हड्डी सहित') 
                : t('Curry Cut (Mixed)', 'मिक्स्ड पीस')}
            </span>
            <span className="flex items-center space-x-1 text-stone-400">
              <Weight className="w-3 h-3 text-stone-400" />
              <span>{t(`Net ${product.netWeightGrams}g`, `शुद्ध ${product.netWeightGrams}g`)}</span>
            </span>
          </div>

          {/* Title */}
          <h3 
            onClick={() => setActiveDetailProduct(product)}
            className="font-bold text-sm sm:text-base text-white hover:text-red-400 transition-colors line-clamp-1 cursor-pointer"
            title={language === 'hi' ? product.nameHi : product.name}
          >
            {language === 'hi' ? product.nameHi : product.name}
          </h3>

          {/* Tagline */}
          <p className="text-stone-400 text-xs line-clamp-2 mt-1 leading-snug">
            {language === 'hi' ? product.taglineHi : product.tagline}
          </p>

          {/* Serves & Pieces Specs */}
          <div className="flex items-center justify-between text-[11px] text-stone-400 bg-stone-800/60 px-2.5 py-1.5 rounded-lg mt-2.5 border border-stone-800">
            <span className="flex items-center space-x-1">
              <Users className="w-3 h-3 text-stone-400" />
              <span>{language === 'hi' ? product.servesHi : product.serves}</span>
            </span>
            <span className="text-stone-300 font-medium font-mono">
              {language === 'hi' ? product.piecesHi : product.pieces}
            </span>
          </div>
        </div>

        {/* Price & Action Row */}
        <div className="pt-2 border-t border-stone-800 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline space-x-1.5">
              <span className="font-extrabold text-lg text-white font-mono">
                ₹{product.price}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-stone-400 line-through font-mono">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>
            <span className="text-[10px] text-emerald-400 font-semibold block">
              {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
            </span>
          </div>

          <div className="flex items-center space-x-1.5">
            {/* Custom Cut Option Trigger */}
            {product.cutOptions.length > 0 && (
              <button
                id={`customize-cut-${product.id}`}
                onClick={() => setActiveCutModalProduct(product)}
                className="p-2 bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white rounded-xl border border-stone-700 text-xs transition-colors cursor-pointer"
                title="Customize Butchering Cut & Pieces"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Add to Cart Button */}
            <button
              id={`add-cart-btn-${product.id}`}
              onClick={() => addToCart(product, 1)}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-xs font-bold px-3 py-2 rounded-xl shadow-md shadow-red-950/60 transition-transform active:scale-95 flex items-center space-x-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{cartQuantity > 0 ? `${t('Add More', 'और जोड़ें')} (${cartQuantity})` : t('Add', 'जोड़ें')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
