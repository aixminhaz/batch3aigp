import { CATEGORIES, HEAD_OFFICE, IMPORTANT_LINKS, type CategoryItem, type InfoModalKey } from '../data/footerData';

interface FooterProps {
  selectedCategoryId: string;
  onSelectCategory: (category: CategoryItem) => void;
  onOpenModal: (key: InfoModalKey) => void;
}

export function Footer({ selectedCategoryId, onSelectCategory, onOpenModal }: FooterProps) {
  return (
    <footer className="w-full bg-[#2b3847] text-slate-100">
      <div className="max-w-[1000px] mx-auto px-6 sm:px-10 pt-16 sm:pt-20 pb-10">
        {/* Top 3-Column Navigation & Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10 pb-16 sm:pb-20">
          {/* Column 1: Categories */}
          <div>
            <h2 className="text-[15px] font-bold tracking-[0.02em] text-white uppercase mb-4">
              CATEGORIES
            </h2>
            <ul className="space-y-2.5">
              {CATEGORIES.map((category) => {
                const isActive = category.id === selectedCategoryId;
                return (
                  <li key={category.id}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(category)}
                      className={`font-bengali text-[15px] leading-snug text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f7941d] ${
                        isActive
                          ? 'text-[#f7941d] font-medium'
                          : 'text-[#e5ebf1] hover:text-white'
                      }`}
                    >
                      {category.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 2: Important Links */}
          <div>
            <h2 className="text-[15px] font-bold tracking-[0.02em] text-white uppercase mb-4">
              IMPORTANT LINKS
            </h2>
            <ul className="space-y-3">
              {IMPORTANT_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onOpenModal(link.id)}
                    className="text-[15px] leading-snug text-[#e5ebf1] hover:text-white transition-colors duration-150 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f7941d]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Head Office */}
          <div>
            <h2 className="text-[22px] sm:text-[24px] font-bold tracking-[0.01em] text-[#f7941d] uppercase leading-tight mb-7">
              {HEAD_OFFICE.heading}
            </h2>
            <address className="not-italic space-y-6 text-[15px] leading-snug text-[#e5ebf1]">
              <p>Address: {HEAD_OFFICE.address}</p>
              <p>
                Phone:{' '}
                <a
                  href={`tel:${HEAD_OFFICE.phone}`}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors duration-150 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f7941d]"
                >
                  {HEAD_OFFICE.phone}
                </a>
              </p>
              <p>
                Whatsapp:{' '}
                <a
                  href={`https://wa.me/${HEAD_OFFICE.whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors duration-150 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f7941d]"
                >
                  {HEAD_OFFICE.whatsapp}
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="border-t border-white/15 pt-7 pb-2">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[12.5px] text-[#98a6b5] sm:pl-16 md:pl-28">
              © 2026 Panjabi Point All Rights Reserved.
            </p>
            <div className="flex items-center gap-2 text-[12.5px]">
              <button
                type="button"
                onClick={() => onOpenModal('privacy')}
                className="text-[#4f86f7] hover:text-[#7fa8ff] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7fa8ff]"
              >
                Privacy Policy
              </button>
              <span className="text-[#64748b]" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                onClick={() => onOpenModal('terms')}
                className="text-[#4f86f7] hover:text-[#7fa8ff] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7fa8ff]"
              >
                Terms and Conditions
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
