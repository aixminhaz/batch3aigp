import { useState } from 'react';
import { Footer } from './components/Footer';
import { FloatingWidgets } from './components/FloatingWidgets';
import { InfoModal } from './components/InfoModal';
import {
  CATEGORIES,
  HEAD_OFFICE,
  type CategoryItem,
  type InfoModalKey,
} from './data/footerData';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryItem>(
    CATEGORIES[0]
  );
  const [activeModal, setActiveModal] = useState<InfoModalKey | null>(null);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#f4f6f8] text-slate-900">
      {/* Minimal 3-Zone Header */}
      <header className="w-full bg-white border-b border-slate-200/80">
        <div className="max-w-[1000px] mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-[#2b3847] whitespace-nowrap shrink-0"
          >
            Panjabi Point
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {CATEGORIES.slice(0, 4).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`font-bengali transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory.id === cat.id
                    ? 'text-[#2b3847] font-semibold'
                    : 'hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </nav>

          <a
            href={`tel:${HEAD_OFFICE.phone}`}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#2b3847] hover:bg-[#1e2833] text-white transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums"
          >
            Call {HEAD_OFFICE.phone}
          </a>
        </div>
      </header>

      {/* Compact Category Preview Area so Footer Remains Immediately Visible */}
      <main id="top" className="flex-1 flex items-center">
        <div className="w-full max-w-[1000px] mx-auto px-6 sm:px-10 py-10 sm:py-12">
          <div className="bg-white rounded-xl border border-slate-200/90 px-6 sm:px-8 py-6 sm:py-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>Selected Collection</span>
                <span aria-hidden="true">·</span>
                <span className="font-bengali">{selectedCategory.fabric}</span>
              </div>
              <h1 className="font-bengali text-2xl sm:text-3xl font-bold text-[#2b3847] tracking-tight text-balance">
                {selectedCategory.label}
              </h1>
              <p className="font-bengali text-[15px] leading-relaxed text-slate-600">
                {selectedCategory.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
              <div className="md:text-right">
                <p className="text-xs text-slate-500">Price Range</p>
                <p className="font-bengali text-lg font-bold text-[#2b3847] tabular-nums">
                  {selectedCategory.priceRange}
                </p>
              </div>
              <a
                href={`https://wa.me/${HEAD_OFFICE.whatsappDigits}?text=${encodeURIComponent(
                  `আসসালামু আলাইকুম, আমি ${selectedCategory.label} সম্পর্কে জানতে চাই।`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bengali px-4 py-2 rounded-lg bg-[#f7941d] hover:bg-[#e58512] text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                হোয়াটসঅ্যাপে অর্ডার করুন
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Faithful Reference Footer Section */}
      <Footer
        selectedCategoryId={selectedCategory.id}
        onSelectCategory={(category) => setSelectedCategory(category)}
        onOpenModal={(key) => setActiveModal(key)}
      />

      {/* Floating Verified Purchase Card + WhatsApp / Phone / Chat Stack */}
      <FloatingWidgets />

      {/* Info Modal for About, Privacy Policy, and Terms & Conditions */}
      <InfoModal
        activeKey={activeModal}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}
