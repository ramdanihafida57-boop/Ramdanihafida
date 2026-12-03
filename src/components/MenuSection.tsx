import { useMemo, useState } from 'react';
import { Minus, Plus, Search, ShoppingBag, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
  MenuItem,
} from '../data/restaurantData';

export interface SelectedDish {
  item: MenuItem;
  quantity: number;
}

const SIGNATURE_PRIORITY = ['tg-1', 'gr-1', 'tr-1', 'ds-3'];

interface MenuSectionProps {
  activeCategory: MenuCategoryId;
  onCategoryChange: (category: MenuCategoryId) => void;
  selectedDishes: Record<string, number>;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onOrderDish: (itemId: string) => void;
  onClearSelection: () => void;
  onProceedToOrder: () => void;
}

export function MenuSection({
  activeCategory,
  onCategoryChange,
  selectedDishes,
  onUpdateQuantity,
  onOrderDish,
  onClearSelection,
  onProceedToOrder,
}: MenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' ||
        (activeCategory === 'featured' ? Boolean(item.featured) : item.category === activeCategory);
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (activeCategory === 'all' || activeCategory === 'featured') {
      return [...filtered].sort((a, b) => {
        const aSig = SIGNATURE_PRIORITY.indexOf(a.id);
        const bSig = SIGNATURE_PRIORITY.indexOf(b.id);
        if (aSig !== -1 && bSig !== -1) return aSig - bSig;
        if (aSig !== -1) return -1;
        if (bSig !== -1) return 1;
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return 0;
      });
    }

    return filtered;
  }, [activeCategory, searchQuery]);

  const { totalCount, totalPrice, selectedList } = useMemo(() => {
    let count = 0;
    let price = 0;
    const list: SelectedDish[] = [];

    for (const item of MENU_ITEMS) {
      const qty = selectedDishes[item.id] || 0;
      if (qty > 0) {
        count += qty;
        price += qty * item.price;
        list.push({ item, quantity: qty });
      }
    }

    return { totalCount: count, totalPrice: price, selectedList: list };
  }, [selectedDishes]);

  return (
    <section id="menu" className="py-16 sm:py-20 bg-[#F7F8F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#0F5132] mb-2">
              قائمة الطعام المميزة · الأسعار بالدرهم المغربي
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#141A16] mb-3"
              style={{ textWrap: 'balance' }}
            >
              قائمة الطعام في مطعم النعيم — بني درار
            </h2>
            <p className="text-base text-[#4B574E] leading-relaxed">
              تصفح أطباقنا المميزة وجميع الأصناف من الطواجن الفخارية والمشويات إلى الكسكس
              الملكي والعصائر الطازجة، واضغط «اطلب الآن» لإرسال طلبك مباشرة.
            </p>
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-[#5A665E] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن طبق أو مكون..."
              aria-label="ابحث في قائمة الطعام"
              className="w-full pr-10 pl-9 py-2.5 text-sm bg-white border border-[#D7DDD3] rounded-lg text-[#141A16] placeholder:text-[#6B766E] focus:outline-none focus:border-[#0F5132] focus:ring-1 focus:ring-[#0F5132]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="مسح البحث"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5A665E] hover:text-[#141A16] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="أقسام قائمة الطعام"
          className="flex items-center gap-1.5 p-1.5 bg-[#EAECE8] rounded-xl overflow-x-auto mb-10"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132] ${
                  isActive
                    ? 'bg-white text-[#0F5132] font-semibold shadow-xs'
                    : 'text-[#47524A] hover:text-[#141A16]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white border border-[#E2E6DF] rounded-xl p-10 text-center">
            <p className="text-base font-semibold text-[#141A16] mb-2">
              لا توجد أطباق مطابقة لبحثك
            </p>
            <p className="text-sm text-[#5A665E] mb-5">
              جرّب البحث بكلمة أخرى أو استعراض جميع الأقسام.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onCategoryChange('all');
              }}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3F26] rounded-lg transition-colors cursor-pointer"
            >
              عرض جميع الأصناف
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {filteredItems.map((item) => {
              const quantity = selectedDishes[item.id] || 0;
              return (
                <article
                  key={item.id}
                  className="bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors duration-150 hover:border-[#C5CEC0]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <p className="text-xs text-[#5A665E] mb-1">
                          <span>{item.categoryLabel}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{item.servingNote}</span>
                        </p>
                        <h3 className="text-lg font-semibold text-[#141A16]">
                          {item.name}
                        </h3>
                      </div>
                      <span className="text-base font-bold text-[#0F5132] tabular-nums whitespace-nowrap shrink-0">
                        {item.price} درهم
                      </span>
                    </div>
                    <p className="text-sm text-[#4B574E] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F0F2EE] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-[#5A665E]">
                      {item.featured ? 'اختيار الزبائن المفضل' : 'متاح بالمحل والتوصيل'}
                    </span>

                    {quantity === 0 ? (
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-[#0F5132] bg-[#F2F6F3] hover:bg-[#E4EDE7] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>أضف</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOrderDish(item.id)}
                          className="px-4 py-2 text-xs font-semibold text-white bg-[#0F5132] hover:bg-[#0B3F26] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
                        >
                          اطلب الآن
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="inline-flex items-center gap-2 bg-[#0F5132] text-white rounded-lg p-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`إنقاص كمية ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-white/15 transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="min-w-[1.5rem] text-center text-sm font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`زيادة كمية ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-white/15 transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={onProceedToOrder}
                          className="px-3 py-2 text-xs font-semibold text-[#0F5132] bg-[#F2F6F3] hover:bg-[#E4EDE7] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          تأكيد الطلب
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Active Pre-Order Summary Box */}
        {totalCount > 0 && (
          <div className="mt-10 bg-[#141A16] text-white rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 text-sm text-[#A6B3AA]">
                <ShoppingBag className="w-4 h-4 text-[#6BC492]" aria-hidden="true" />
                <span>ملخص اختياراتك للطلب أو الحجز المسبق</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-white font-medium">
                  {totalCount} {totalCount === 1 ? 'طبق' : 'أطباق'}
                </span>
              </div>
              <p className="text-sm text-[#D6DDD8] leading-relaxed">
                {selectedList
                  .map((entry) => `${entry.item.name} (×${entry.quantity})`)
                  .join(' · ')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <div className="text-start">
                <p className="text-xs text-[#A6B3AA]">المجموع التقديري</p>
                <p className="text-xl font-bold text-white tabular-nums">
                  {totalPrice} درهم
                </p>
              </div>
              <button
                type="button"
                onClick={onClearSelection}
                className="px-4 py-2.5 text-sm font-medium text-[#D6DDD8] hover:text-white border border-white/20 hover:border-white/40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                إفراغ الاختيارات
              </button>
              <button
                type="button"
                onClick={onProceedToOrder}
                className="px-6 py-2.5 text-sm font-semibold text-[#141A16] bg-white hover:bg-[#EAECE8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                إتمام الطلب أو الحجز
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
