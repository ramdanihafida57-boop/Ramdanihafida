import { HERO_IMAGE, RESTAURANT_INFO } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExploreMenu: () => void;
  onReserveClick: () => void;
}

export function HeroSection({ onExploreMenu, onReserveClick }: HeroSectionProps) {
  return (
    <section id="top" className="pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column balanced hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              {/* Clean unboxed regional metadata kicker */}
              <div className="flex flex-wrap items-center gap-2 text-sm text-[#4F5B53] mb-5">
                <span className="font-medium text-[#0F5132]">{RESTAURANT_INFO.city}</span>
                <span aria-hidden="true">·</span>
                <span>{RESTAURANT_INFO.region}</span>
                <span aria-hidden="true">·</span>
                <span>ضيافة مغربية أصيلة</span>
              </div>

              <h1
                className="font-display font-bold text-[#141A16] leading-[1.2] mb-6"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                أهلاً بكم في مطعم النعيم ببني درار
              </h1>

              <p className="text-base sm:text-lg text-[#424D45] leading-relaxed max-w-xl mb-8">
                عنوان الضيافة المغربية الأصيلة على المحور الرئيسي لبني درار بين وجدة وأحفير:
                نقدم لكم الطواجن الفخارية المطهوة على المهل، مشويات الفحم الطازجة، كسكس
                الجمعة الملكي، وفطور الصباح البلدي في صالة عائلية هادئة.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreMenu}
                className="px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0F5132] hover:bg-[#0B3F26] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
              >
                تصفح القائمة
              </button>
              <button
                type="button"
                onClick={onReserveClick}
                className="px-6 py-3.5 text-sm sm:text-base font-semibold text-[#141A16] bg-white hover:bg-[#EEF1EC] border border-[#D7DDD3] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
              >
                احجز أو اطلب الآن
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[380px] rounded-xl overflow-hidden border border-[#E2E6DF] bg-[#EAECE8]">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="مائدة مطعم النعيم ببني درار"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column practical facts strip below the hero split */}
        <div className="mt-10 pt-8 border-t border-[#E2E6DF] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="text-xs font-medium text-[#5A665E] mb-1.5">ساعات العمل</p>
            <p className="text-base font-semibold text-[#141A16] tabular-nums">
              {RESTAURANT_INFO.hours}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5A665E] mb-1.5">الطاقة الاستيعابية</p>
            <p className="text-base font-semibold text-[#141A16] tabular-nums">
              {RESTAURANT_INFO.capacity}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5A665E] mb-1.5">طرق الخدمة</p>
            <p className="text-base font-semibold text-[#141A16]">
              {RESTAURANT_INFO.serviceModes}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5A665E] mb-1.5">العنوان</p>
            <p className="text-base font-semibold text-[#141A16]">
              {RESTAURANT_INFO.address}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
