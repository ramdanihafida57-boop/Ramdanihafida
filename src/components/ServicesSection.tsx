import { RESTAURANT_SERVICES, SALON_IMAGE } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-16 sm:py-20 bg-white border-y border-[#E2E6DF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Architectural Dining Salon Photo */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] sm:min-h-[420px] rounded-xl overflow-hidden border border-[#E2E6DF] bg-[#EAECE8]">
              <ResilientImage
                src={SALON_IMAGE.src}
                alt={SALON_IMAGE.alt}
                fallbackTitle="الصالة العائلية في مطعم النعيم"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Editorial Numbered Services List */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#0F5132] mb-2">
              الفضاء والخدمات · تجربة متكاملة
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#141A16] mb-4"
              style={{ textWrap: 'balance' }}
            >
              ضيافة تليق بعائلات بني درار وزوارها
            </h2>
            <p className="text-base text-[#4B574E] leading-relaxed mb-8">
              لا يقتصر مطعم النعيم على تقديم الوجبات اليومية فحسب، بل يوفر فضاءً عائلياً
              هادئاً وخدمات متكاملة للطلبات السفرية وتنظيم ولائم المناسبات.
            </p>

            <div className="divide-y divide-[#E2E6DF] border-y border-[#E2E6DF]">
              {RESTAURANT_SERVICES.map((service) => (
                <div key={service.number} className="py-5 first:pt-4 last:pb-4">
                  <h3 className="text-base sm:text-lg font-semibold text-[#141A16] mb-1.5">
                    <span className="text-[#0F5132] tabular-nums ml-2">
                      {service.number}.
                    </span>
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#4B574E] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
