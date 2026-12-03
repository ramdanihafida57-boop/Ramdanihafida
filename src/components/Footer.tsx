import { RESTAURANT_INFO } from '../data/restaurantData';

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#E2E6DF] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-xl font-bold text-[#141A16]">
            {RESTAURANT_INFO.name} — {RESTAURANT_INFO.city}
          </p>
          <p className="text-xs text-[#5A665E] mt-1">
            {RESTAURANT_INFO.address} · {RESTAURANT_INFO.hours}
          </p>
        </div>

        <nav
          aria-label="روابط التذييل"
          className="flex flex-wrap items-center gap-6 text-sm text-[#4B574E]"
        >
          <a href="#specialties" className="hover:text-[#0F5132] transition-colors">
            المأكولات
          </a>
          <a href="#menu" className="hover:text-[#0F5132] transition-colors">
            القائمة
          </a>
          <a href="#services" className="hover:text-[#0F5132] transition-colors">
            الخدمات
          </a>
          <a href="#reserve" className="hover:text-[#0F5132] transition-colors">
            الحجز والتواصل
          </a>
        </nav>

        <p className="text-xs text-[#5A665E]">
          جميع الحقوق محفوظة © {new Date().getFullYear()} {RESTAURANT_INFO.name} — {RESTAURANT_INFO.city}
        </p>
      </div>
    </footer>
  );
}
