import React, { useState, useMemo } from 'react';
import { ProductCard } from './ProductCard';
import { Product } from '../types';
import { SlidersHorizontal, Tag, LayoutGrid, Columns2, Sparkles } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onQuickView: (product: Product) => void;
  selectedCategory?: string;
  onSelectCategory?: (category: string) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = React.memo(({
  products,
  onAddToCart,
  onBuyNow,
  onQuickView,
  selectedCategory: propCategory,
  onSelectCategory: propSetCategory
}) => {
  const [internalCategory, setInternalCategory] = useState<string>('all');
  const selectedCategory = propCategory !== undefined ? propCategory : internalCategory;
  const setSelectedCategory = (cat: string) => {
    if (propSetCategory) {
      propSetCategory(cat);
    } else {
      setInternalCategory(cat);
    }
  };

  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  // Default to 2 columns (Double view: Daen & Baen / Left & Right)
  const [gridCols, setGridCols] = useState<'double' | 'grid'>('double');

  const categories = [
    { id: 'all', label: 'All Electronics (80% Off)' },
    { id: 'phones', label: 'Smartphones & Foldables' },
    { id: 'laptops', label: 'Smart Laptops' },
    { id: 'computers', label: 'Gaming & Studio PCs' },
    { id: 'tvs', label: '8K Smart TVs' },
    { id: 'cameras', label: '4K DSLR Cameras' },
    { id: 'drones', label: 'Smart GPS Drones' },
    { id: 'tablets', label: 'OLED Tablets' },
    { id: 'wearables', label: 'Smartwatches & VR' },
    { id: 'microphones', label: 'Studio Microphones' },
    { id: 'audio', label: 'Speakers & Headphones' },
    { id: 'smart-home', label: 'Smart IoT Hubs' },
    { id: 'security', label: '4K Security' },
    { id: 'accessories', label: 'Keyboards & Peripherals' }
  ];

  const sortedProducts = useMemo(() => {
    const filtered = products.filter(item => {
      if (item.approvalStatus && item.approvalStatus !== 'approved') return false;
      if (selectedCategory === 'all') return true;
      return item.category === selectedCategory;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [products, selectedCategory, sortBy]);

  return (
    <section id="shop-catalog-section" className="bg-[#FAF8F5] text-stone-900 py-8 sm:py-12 lg:py-16 border-b border-stone-200/90 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8">
        
        {/* Section Header with 80% Discount Highlight */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-5 sm:mb-6 gap-3 sm:gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-red-600 font-extrabold text-[11px] sm:text-xs uppercase tracking-wider mb-1">
              <Tag className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>Flat 80% Super Discount • सबसे सस्ते दाम</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold text-stone-950 font-['Outfit'] tracking-tight">
              Featured Electronics & Smart Tech
            </h2>
            <p className="text-[11px] sm:text-xs text-stone-500 mt-0.5 max-w-xl">
              PCs, Laptops, 4K DSLR Cameras, Smartphones, Studio Mics & Audio systems — दाएँ और बाएँ डबल तस्वीर डिस्प्ले।
            </p>
          </div>

          {/* Controls: Double/Multi Grid View Switcher & Sorting */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {/* View Mode Toggle: Double (Daen & Baen) vs Multi-Grid */}
            <div className="flex items-center bg-white border border-stone-200/90 rounded-xl p-0.5 sm:p-1 shadow-xs">
              <button
                type="button"
                onClick={() => setGridCols('double')}
                title="Double Photos View (दाएँ और बाएँ 2-कॉलम)"
                className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
                  gridCols === 'double'
                    ? 'bg-stone-900 text-orange-400 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Columns2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span className="hidden sm:inline">Double View (2-Col)</span>
                <span className="sm:hidden">डबल (2)</span>
              </button>

              <button
                type="button"
                onClick={() => setGridCols('grid')}
                title="Grid View (3/4 Columns)"
                className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
                  gridCols === 'grid'
                    ? 'bg-stone-900 text-orange-400 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <LayoutGrid className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span className="hidden sm:inline">Multi Grid</span>
                <span className="sm:hidden">ग्रिड</span>
              </button>
            </div>

            {/* Sort Select */}
            <div className="flex items-center bg-white border border-stone-200/90 rounded-xl px-2.5 py-1 sm:px-3 sm:py-1.5 shadow-xs text-xs text-stone-700">
              <SlidersHorizontal className="w-3 h-3 sm:w-3.5 sm:h-3.5 mr-1.5 text-stone-400" />
              <label htmlFor="sort-select" className="sr-only">Sort products</label>
              <select
                id="sort-select"
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent font-medium focus:outline-none cursor-pointer text-[11px] sm:text-xs text-stone-800"
              >
                <option value="featured">Featured (80% Off)</option>
                <option value="rating">Top Rated</option>
                <option value="price-low">Price: Low to High (सस्ता पहले)</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pill Tabs (Sleek, Compact & Smooth) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2.5 mb-5 sm:mb-6 no-scrollbar">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-filter-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all duration-150 whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-stone-900 text-orange-400 border border-stone-800 shadow-xs font-semibold'
                    : 'bg-white text-stone-600 hover:text-stone-900 hover:bg-stone-50 border border-stone-200/90 shadow-2xs active:scale-95'
                }`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* 
          Product Cards Grid:
          - Double View (default): 2 columns on mobile, 2 columns on tablet, 2 columns on desktop (दाएँ और बाएँ symmetrical pairs)
          - Multi Grid: 2 columns on mobile, 3 on tablet, 4 on desktop
        */}
        <div className={`grid gap-2 sm:gap-4 md:gap-5 ${
          gridCols === 'double'
            ? 'grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2'
            : 'grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
        }`}>
          {sortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onBuyNow={onBuyNow}
              onQuickView={onQuickView}
            />
          ))}
        </div>

        {sortedProducts.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200 p-8 shadow-xs">
            <p className="text-stone-500 font-medium text-xs sm:text-sm">No items found in this category.</p>
            <button
              onClick={() => setSelectedCategory('all')}
              className="mt-3 px-4 py-1.5 rounded-xl bg-orange-600 text-white text-xs font-bold cursor-pointer"
            >
              Show All Products
            </button>
          </div>
        )}

      </div>
    </section>
  );
});
