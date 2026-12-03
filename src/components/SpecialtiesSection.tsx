import { ArrowLeft } from 'lucide-react';
import { MenuCategoryId, SPECIALTY_PILLARS } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface SpecialtiesSectionProps {
  onSelectCategory: (category: MenuCategoryId) => void;
}

export function SpecialtiesSection({ onSelectCategory }: SpecialtiesSectionProps) {
  return (
    <section
      id="specialties"
      className="py-16 sm:py-20 bg-white border-y border-[#E2E6DF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#0F5132] mb-2">
            مطبخ النعيم · تخصصات يومية
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold text-[#141A16] mb-3"
            style={{ textWrap: 'balance' }}
          >
            أركان المائدة في مطعم النعيم
          </h2>
          <p className="text-base text-[#4B574E] leading-relaxed">
            نعدّ أطباقنا يومياً بوصفات مغربية متوارثة وبمكونات مختارة بعناية من المنطقة
            الشرقية، من فطور الصباح حتى عشاء المشويات والطواجن.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {SPECIALTY_PILLARS.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => onSelectCategory(pillar.categoryId)}
              className="group text-start flex flex-col bg-[#F7F8F6] rounded-xl overflow-hidden border border-[#E2E6DF] hover:border-[#0F5132]/40 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAECE8]">
                <ResilientImage
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  fallbackTitle={pillar.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#5A665E] mb-1.5">
                    {pillar.kicker}
                  </p>
                  <h3 className="text-lg font-semibold text-[#141A16] mb-2 group-hover:text-[#0F5132] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#4B574E] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5132]">
                  <span>تصفح الأطباق</span>
                  <ArrowLeft className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
