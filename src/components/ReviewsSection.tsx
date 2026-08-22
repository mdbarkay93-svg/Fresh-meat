import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Star, ThumbsUp, CheckCircle2, ShieldCheck, Image as ImageIcon, Camera } from 'lucide-react';
import { PRODUCTS } from '../data/products';

export const ReviewModal: React.FC = () => {
  const { 
    activeReviewModalProduct, 
    setActiveReviewModalProduct, 
    addReview, 
    language, 
    t 
  } = useApp();

  const product = activeReviewModalProduct;

  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(5);
  const [name, setName] = useState<string>('Barkay Khan');
  const [title, setTitle] = useState<string>('');
  const [comment, setComment] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<string[]>(['Super Fresh', 'Tender Meat']);
  const [hasPhoto, setHasPhoto] = useState<boolean>(true);

  React.useEffect(() => {
    if (product) {
      setRating(5);
      setHoverRating(5);
      setTitle('');
      setComment('');
      setSelectedTags(['Super Fresh', 'Tender Meat']);
      setHasPhoto(true);
    }
  }, [product]);

  if (!product) return null;

  const availableTags = [
    'Super Fresh',
    'Tender Meat',
    'Clean Cuts',
    'Zero Odour',
    'Juicy Marrow',
    'Fast 30m Delivery',
    'Perfect for Biryani',
    'Great Packaging'
  ];

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    addReview({
      productId: product.id,
      userName: name.trim() || 'Happy Customer',
      rating,
      title: title.trim() || 'Delicious and fresh quality!',
      comment: comment.trim(),
      tags: selectedTags,
      imageUrl: hasPhoto ? product.imageUrl : undefined,
    });

    setActiveReviewModalProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div 
        id="review-modal-container"
        className="bg-stone-900 border border-stone-700 text-stone-100 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between pb-3 border-b border-stone-800">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-amber-950 border border-amber-800 flex items-center justify-center text-amber-400">
              <Star className="w-4 h-4 fill-amber-400" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">
                {t('Write Customer Review', 'अपनी समीक्षा लिखें')}
              </h3>
              <p className="text-xs text-stone-400">{product.name}</p>
            </div>
          </div>
          <button 
            onClick={() => setActiveReviewModalProduct(null)} 
            className="text-stone-400 hover:text-white p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Star rating selector */}
          <div className="text-center bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-1">
            <span className="text-stone-400 text-xs block">{t('Overall Meat Freshness & Tenderness', 'ताजगी व स्वाद रेटिंग')}</span>
            <div className="flex justify-center items-center space-x-2 py-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(rating)}
                  onClick={() => setRating(star)}
                  className="p-1 cursor-pointer transition-transform hover:scale-125 focus:outline-none"
                >
                  <Star
                    className={`w-7 h-7 ${
                      star <= (hoverRating || rating)
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-stone-700'
                    }`}
                  />
                </button>
              ))}
            </div>
            <span className="font-bold text-amber-300 font-mono text-sm">
              {rating === 5 ? '⭐⭐⭐⭐⭐ Exceptional 5/5' : `${rating}/5 Stars`}
            </span>
          </div>

          {/* Review tags */}
          <div>
            <label className="font-bold text-stone-200 block mb-1.5">{t('Select Highlights / Tags', 'विशेषताएं चुनें')}</label>
            <div className="flex flex-wrap gap-1.5">
              {availableTags.map(tag => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`px-2.5 py-1 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                    selectedTags.includes(tag)
                      ? 'bg-red-950 border-red-500 text-white'
                      : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Name & Title */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-stone-400 block mb-1">{t('Your Name', 'आपका नाम')}</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="text-stone-400 block mb-1">{t('Review Headline', 'शीर्षक')}</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Melt in mouth mutton!"
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          {/* Comment */}
          <div>
            <label className="text-stone-400 block mb-1">{t('Detailed Feedback & Cooking Experience', 'विस्तृत अनुभव व स्वाद')}</label>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={t('How was the cut, cleanliness, packaging temperature, and curry outcome?', 'मीट की कटिंग, सफाई, और करी का स्वाद कैसा था?')}
              className="w-full bg-stone-800 border border-stone-700 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Photo attach toggle simulation */}
          <div className="flex items-center justify-between p-3 bg-stone-950 rounded-xl border border-stone-800">
            <div className="flex items-center space-x-2">
              <Camera className="w-4 h-4 text-amber-400" />
              <span className="text-stone-300">{t('Attach Dish / Cooking Photo', 'पके हुए व्यंजन की फोटो लगाएं')}</span>
            </div>
            <button
              type="button"
              onClick={() => setHasPhoto(!hasPhoto)}
              className={`px-3 py-1 rounded-lg text-xs font-bold border transition-colors ${
                hasPhoto ? 'bg-emerald-950 text-emerald-300 border-emerald-700' : 'bg-stone-800 text-stone-400 border-stone-700'
              }`}
            >
              {hasPhoto ? '✓ Photo Attached' : '+ Add Photo'}
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold py-3 rounded-xl shadow-lg transition-transform active:scale-95 text-xs cursor-pointer"
          >
            {t('Submit Review & Earn 50 MeatCash Pts', 'समीक्षा सबमिट करें (+50 पॉइंट्स)')}
          </button>
        </form>
      </div>
    </div>
  );
};

export const ReviewsSection: React.FC = () => {
  const { reviews, likeReview, setActiveReviewModalProduct, language, t } = useApp();
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');

  const filteredReviews = filterRating === 'all' 
    ? reviews 
    : reviews.filter(r => r.rating === filterRating);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      
      {/* Review Ratings Dashboard Header */}
      <div className="bg-stone-900 border border-stone-800 p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-5">
          <div className="text-center bg-stone-950 p-5 rounded-2xl border border-stone-800 min-w-[130px]">
            <span className="text-4xl font-extrabold text-white font-mono">4.9</span>
            <div className="flex justify-center text-amber-400 text-sm my-1">
              ★★★★★
            </div>
            <span className="text-[11px] text-stone-400 block">{t('Based on 1,840+ Orders', '1,840+ ग्राहकों द्वारा')}</span>
          </div>

          <div className="space-y-1.5 text-xs">
            <h3 className="font-bold text-white text-lg font-serif">
              {t('Verified Customer Experiences', 'सत्यापित ग्राहकों के अनुभव')}
            </h3>
            <p className="text-stone-400 text-xs">
              {t('100% genuine reviews from verified meat lovers across town.', 'ताज़ा और स्वादिष्ट मीट के प्रामाणिक अनुभव।')}
            </p>
            <div className="flex items-center space-x-3 text-emerald-400 font-semibold pt-1">
              <span className="flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>99.4% Freshness Rate</span>
              </span>
              <span className="flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>32 Mins Avg Delivery</span>
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={() => setActiveReviewModalProduct(PRODUCTS[0])}
          className="bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-lg transition-transform active:scale-95 flex items-center space-x-1.5 cursor-pointer whitespace-nowrap"
        >
          <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
          <span>{t('Write a Review', 'समीक्षा लिखें')}</span>
        </button>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs">
        <span className="text-stone-400 font-bold mr-1">{t('Filter By:', 'फ़िल्टर:')}</span>
        <button
          onClick={() => setFilterRating('all')}
          className={`px-3 py-1.5 rounded-xl font-bold border transition-colors cursor-pointer ${
            filterRating === 'all' ? 'bg-red-950 border-red-500 text-white' : 'bg-stone-900 border-stone-800 text-stone-400'
          }`}
        >
          {t('All Reviews', 'सभी')} ({reviews.length})
        </button>
        {[5, 4].map(stars => (
          <button
            key={stars}
            onClick={() => setFilterRating(stars)}
            className={`px-3 py-1.5 rounded-xl font-bold border transition-colors cursor-pointer ${
              filterRating === stars ? 'bg-red-950 border-red-500 text-white' : 'bg-stone-900 border-stone-800 text-stone-400'
            }`}
          >
            {stars} ★ ({reviews.filter(r => r.rating === stars).length})
          </button>
        ))}
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredReviews.map(rev => {
          const product = PRODUCTS.find(p => p.id === rev.productId);
          return (
            <div 
              key={rev.id}
              className="bg-stone-900 border border-stone-800 rounded-3xl p-5 shadow-lg space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-red-600 to-amber-600 text-white font-bold text-xs flex items-center justify-center">
                      {rev.userName.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="font-bold text-white text-xs">{rev.userName}</span>
                        {rev.verifiedBuyer && (
                          <span className="text-[10px] text-emerald-400 flex items-center space-x-0.5">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Verified Buyer</span>
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-stone-500">{rev.date}</span>
                    </div>
                  </div>

                  <div className="flex text-amber-400 text-xs">
                    {'★'.repeat(rev.rating)}
                  </div>
                </div>

                {product && (
                  <div className="text-[11px] text-stone-400 bg-stone-950 px-2.5 py-1 rounded-lg border border-stone-800 flex items-center space-x-1.5">
                    <span>Cut:</span>
                    <strong className="text-stone-200">{product.name}</strong>
                  </div>
                )}

                <h4 className="font-bold text-white text-xs sm:text-sm">{rev.title}</h4>
                <p className="text-stone-300 text-xs leading-relaxed">{rev.comment}</p>

                {/* Photo attached */}
                {rev.imageUrl && (
                  <div className="h-32 rounded-xl overflow-hidden bg-stone-950 border border-stone-800">
                    <img 
                      src={rev.imageUrl} 
                      alt={rev.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                {/* Review tags */}
                {rev.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {rev.tags.map((t, idx) => (
                      <span key={idx} className="bg-stone-950 text-stone-400 border border-stone-800 text-[10px] px-2 py-0.5 rounded-md font-medium">
                        ✓ {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Like review */}
              <div className="pt-2 border-t border-stone-800 flex items-center justify-between text-xs text-stone-400">
                <span>Was this review helpful?</span>
                <button
                  onClick={() => likeReview(rev.id)}
                  className="flex items-center space-x-1 text-stone-300 hover:text-white bg-stone-800 px-2.5 py-1 rounded-lg border border-stone-700 transition-colors cursor-pointer"
                >
                  <ThumbsUp className="w-3 h-3 text-amber-400" />
                  <span>Helpful ({rev.likes})</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
