import { RESTAURANT_INFO } from '../data/restaurantData';

interface NavbarProps {
  onReserveClick: () => void;
}

export function Navbar({ onReserveClick }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#F7F8F6]/95 backdrop-blur-sm border-b border-[#E2E6DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-bold text-[#141A16] tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F5132]"
        >
          {RESTAURANT_INFO.name}
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#47524A]"
        >
          <a
            href="#specialties"
            className="hover:text-[#0F5132] hover:underline underline-offset-8 decoration-[#0F5132] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            المأكولات
          </a>
          <a
            href="#menu"
            className="hover:text-[#0F5132] hover:underline underline-offset-8 decoration-[#0F5132] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            قائمة الطعام
          </a>
          <a
            href="#services"
            className="hover:text-[#0F5132] hover:underline underline-offset-8 decoration-[#0F5132] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            الخدمات والفضاء
          </a>
          <a
            href="#reserve"
            className="hover:text-[#0F5132] hover:underline underline-offset-8 decoration-[#0F5132] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            احجز أو اطلب
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onReserveClick}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3F26] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
          >
            احجز أو اطلب
          </button>
        </div>
      </div>
    </header>
  );
}
