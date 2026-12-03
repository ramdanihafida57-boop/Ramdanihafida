import { FormEvent, useMemo, useState } from 'react';
import { Check, Clock, Copy, MapPin, Phone } from 'lucide-react';
import { MENU_ITEMS, RESTAURANT_INFO } from '../data/restaurantData';

export type InquiryMode = 'delivery' | 'table' | 'takeaway';

const MODE_LABELS: Record<InquiryMode, string> = {
  delivery: 'توصيل للمنزل',
  table: 'حجز طاولة في المطعم',
  takeaway: 'استلام من المطعم',
};

interface ReservationSectionProps {
  mode: InquiryMode;
  onModeChange: (mode: InquiryMode) => void;
  selectedDishes: Record<string, number>;
  onClearSelection: () => void;
}

interface SubmittedRecord {
  reference: string;
  mode: InquiryMode;
  fullName: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  notes: string;
  dishesSummary: string[];
  estimatedTotal: number;
}

export function ReservationSection({
  mode,
  onModeChange,
  selectedDishes,
  onClearSelection,
}: ReservationSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-12-04');
  const [time, setTime] = useState('13:30');
  const [guests, setGuests] = useState('4');
  const [notes, setNotes] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedRecord | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const { dishesSummary, estimatedTotal } = useMemo(() => {
    const summary: string[] = [];
    let total = 0;
    for (const item of MENU_ITEMS) {
      const qty = selectedDishes[item.id] || 0;
      if (qty > 0) {
        summary.push(`${item.name} × ${qty}`);
        total += item.price * qty;
      }
    }
    return { dishesSummary: summary, estimatedTotal: total };
  }, [selectedDishes]);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(RESTAURANT_INFO.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();

    if (cleanName.length < 2) {
      setErrorMessage('يرجى إدخال الاسم الكامل بشكل صحيح.');
      return;
    }

    const phoneDigits = cleanPhone.replace(/\D/g, '');
    if (phoneDigits.length < 9) {
      setErrorMessage('يرجى إدخال رقم هاتف مغربي صحيح للتواصل وتأكيد الطلب.');
      return;
    }

    if (!date || !time) {
      setErrorMessage('يرجى تحديد التاريخ والوقت المناسبين.');
      return;
    }

    const refNumber = `NM-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmitted({
      reference: refNumber,
      mode,
      fullName: cleanName,
      phone: cleanPhone,
      date,
      time,
      guests,
      notes: notes.trim(),
      dishesSummary,
      estimatedTotal,
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setFullName('');
    setPhone('');
    setNotes('');
    onClearSelection();
  };

  return (
    <section id="reserve" className="py-16 sm:py-20 bg-[#F7F8F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Location & Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-medium text-[#0F5132] mb-2">
                الموقع والحجز المباشر
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#141A16] mb-3"
                style={{ textWrap: 'balance' }}
              >
                احجز طاولتك أو اطلب للتوصيل في بني درار
              </h2>
              <p className="text-base text-[#4B574E] leading-relaxed">
                يقع مطعم النعيم في قلب مدينة بني درار على المحور الرئيسي المؤدي نحو وجدة
                وأحفير، مع سهولة الوصول وتوفر مواقف السيارات القريبة.
              </p>
            </div>

            <div className="bg-white border border-[#E2E6DF] rounded-xl p-6 space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#0F5132] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#5A665E] mb-1">العنوان</p>
                  <p className="text-sm sm:text-base font-semibold text-[#141A16]">
                    {RESTAURANT_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-[#F0F2EE]">
                <Clock className="w-5 h-5 text-[#0F5132] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#5A665E] mb-1">أوقات العمل</p>
                  <p className="text-sm sm:text-base font-semibold text-[#141A16] tabular-nums">
                    {RESTAURANT_INFO.hours}
                  </p>
                  <p className="text-xs text-[#5A665E] mt-1">
                    فطور صباحي · غداء · عشاء · كسكس يوم الجمعة
                  </p>
                </div>
              </div>

              <div className="flex items-start justify-between gap-3 pt-5 border-t border-[#F0F2EE]">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#0F5132] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#5A665E] mb-1">
                      الهاتف والطلبات
                    </p>
                    <p
                      dir="ltr"
                      className="text-sm sm:text-base font-semibold text-[#141A16] tabular-nums text-right"
                    >
                      {RESTAURANT_INFO.phone}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#141A16] bg-[#F7F8F6] hover:bg-[#EAECE8] border border-[#D7DDD3] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0F5132]" aria-hidden="true" />
                      <span>تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>نسخ الرقم</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Reservation & Order Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E2E6DF] rounded-xl p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-semibold text-[#0F5132] mb-1.5">
                      تم استلام طلبك بنجاح · رقم المرجع {submitted.reference}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141A16]">
                      شكراً لك يا {submitted.fullName}!
                    </h3>
                    <p className="text-sm text-[#4B574E] mt-2">
                      تم استلام طلبك ({MODE_LABELS[submitted.mode]}) في مطعم النعيم وسنتواصل
                      معك فوراً عبر الرقم{' '}
                      <span dir="ltr" className="font-semibold text-[#141A16] tabular-nums">
                        {submitted.phone}
                      </span>{' '}
                      لتأكيد التفاصيل.
                    </p>
                  </div>

                  <div className="bg-[#F7F8F6] border border-[#E2E6DF] rounded-xl p-5 space-y-3 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#5A665E]">نوع الطلب</span>
                      <span className="font-semibold text-[#141A16]">
                        {MODE_LABELS[submitted.mode]}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#5A665E]">الاسم الكامل</span>
                      <span className="font-semibold text-[#141A16]">
                        {submitted.fullName}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#5A665E]">التاريخ والوقت</span>
                      <span className="font-semibold text-[#141A16] tabular-nums">
                        {submitted.date} · {submitted.time}
                      </span>
                    </div>
                    {submitted.mode === 'table' && (
                      <div className="flex justify-between gap-4">
                        <span className="text-[#5A665E]">عدد الأشخاص</span>
                        <span className="font-semibold text-[#141A16] tabular-nums">
                          {submitted.guests} أشخاص
                        </span>
                      </div>
                    )}
                    {submitted.dishesSummary.length > 0 && (
                      <div className="pt-3 border-t border-[#E2E6DF]">
                        <p className="text-[#5A665E] mb-1.5">الأطباق المختارة:</p>
                        <ul className="space-y-1 text-[#141A16] font-medium">
                          {submitted.dishesSummary.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                        <p className="mt-2 font-bold text-[#0F5132] tabular-nums">
                          المجموع التقديري: {submitted.estimatedTotal} درهم
                        </p>
                      </div>
                    )}
                    {submitted.notes && (
                      <div className="pt-3 border-t border-[#E2E6DF]">
                        <p className="text-[#5A665E] mb-1">تفاصيل الطلب / ملاحظات:</p>
                        <p className="text-[#141A16]">{submitted.notes}</p>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-2.5 text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3F26] rounded-lg transition-colors cursor-pointer"
                  >
                    إجراء حجز أو طلب جديد
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#F0F2EE]">
                    <div>
                      <h3 className="text-xl font-semibold text-[#141A16]">
                        استمارة الحجز والطلب المسبق
                      </h3>
                      <p className="text-xs text-[#5A665E] mt-1">
                        اختر نوع الخدمة وأدخل بياناتك لتجهيز طلبك مسبقاً
                      </p>
                    </div>

                    {/* Segmented Mode Control */}
                    <div className="inline-flex flex-wrap p-1 bg-[#EAECE8] rounded-lg shrink-0 self-start gap-1">
                      <button
                        type="button"
                        onClick={() => onModeChange('delivery')}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          mode === 'delivery'
                            ? 'bg-white text-[#0F5132] shadow-xs'
                            : 'text-[#47524A] hover:text-[#141A16]'
                        }`}
                      >
                        توصيل للمنزل
                      </button>
                      <button
                        type="button"
                        onClick={() => onModeChange('table')}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          mode === 'table'
                            ? 'bg-white text-[#0F5132] shadow-xs'
                            : 'text-[#47524A] hover:text-[#141A16]'
                        }`}
                      >
                        حجز طاولة في المطعم
                      </button>
                      <button
                        type="button"
                        onClick={() => onModeChange('takeaway')}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          mode === 'takeaway'
                            ? 'bg-white text-[#0F5132] shadow-xs'
                            : 'text-[#47524A] hover:text-[#141A16]'
                        }`}
                      >
                        استلام من المطعم
                      </button>
                    </div>
                  </div>

                  {dishesSummary.length > 0 && (
                    <div className="bg-[#F2F6F3] border border-[#D4E2D8] rounded-lg p-4 text-sm">
                      <div className="flex items-center justify-between gap-4 mb-1.5">
                        <span className="font-semibold text-[#0F5132]">
                          الأطباق المختارة من القائمة
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-[#0F5132] tabular-nums">
                            {estimatedTotal} درهم
                          </span>
                          <button
                            type="button"
                            onClick={onClearSelection}
                            className="text-xs font-medium text-[#5A665E] hover:text-[#141A16] underline cursor-pointer"
                          >
                            إفراغ
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-[#37483D] leading-relaxed">
                        {dishesSummary.join(' · ')}
                      </p>
                    </div>
                  )}

                  {errorMessage && (
                    <div
                      role="alert"
                      className="p-3.5 text-sm font-medium text-[#842029] bg-[#F8D7DA]/60 border border-[#F1AEB5] rounded-lg"
                    >
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="res-name"
                        className="block text-sm font-medium text-[#141A16] mb-1.5"
                      >
                        الاسم الكامل
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="مثال: محمد العبدلاوي"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F8F6] border border-[#D7DDD3] rounded-lg text-[#141A16] placeholder:text-[#6B766E] focus:outline-none focus:bg-white focus:border-[#0F5132] focus:ring-1 focus:ring-[#0F5132]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block text-sm font-medium text-[#141A16] mb-1.5"
                      >
                        رقم الهاتف
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        dir="ltr"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="06 00 00 00 00"
                        className="w-full px-3.5 py-2.5 text-sm text-right bg-[#F7F8F6] border border-[#D7DDD3] rounded-lg text-[#141A16] placeholder:text-[#6B766E] tabular-nums focus:outline-none focus:bg-white focus:border-[#0F5132] focus:ring-1 focus:ring-[#0F5132]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-date"
                        className="block text-sm font-medium text-[#141A16] mb-1.5"
                      >
                        التاريخ
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F8F6] border border-[#D7DDD3] rounded-lg text-[#141A16] tabular-nums focus:outline-none focus:bg-white focus:border-[#0F5132] focus:ring-1 focus:ring-[#0F5132]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-time"
                        className="block text-sm font-medium text-[#141A16] mb-1.5"
                      >
                        الوقت المفضل
                      </label>
                      <input
                        id="res-time"
                        type="time"
                        required
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F8F6] border border-[#D7DDD3] rounded-lg text-[#141A16] tabular-nums focus:outline-none focus:bg-white focus:border-[#0F5132] focus:ring-1 focus:ring-[#0F5132]"
                      />
                    </div>
                  </div>

                  {mode === 'table' && (
                    <div>
                      <label
                        htmlFor="res-guests"
                        className="block text-sm font-medium text-[#141A16] mb-1.5"
                      >
                        عدد الأشخاص وطبيعة الجلسة
                      </label>
                      <select
                        id="res-guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F8F6] border border-[#D7DDD3] rounded-lg text-[#141A16] focus:outline-none focus:bg-white focus:border-[#0F5132] focus:ring-1 focus:ring-[#0F5132]"
                      >
                        <option value="2">شخصان (طاولة هادئة)</option>
                        <option value="4">4 أشخاص (طاولة عائلية)</option>
                        <option value="6">6 أشخاص (جلسة عائلية)</option>
                        <option value="10">8 إلى 12 شخصاً (مائدة جماعية)</option>
                        <option value="20+">أكثر من 15 شخصاً (وليمة أو مناسبة)</option>
                      </select>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="res-notes"
                      className="block text-sm font-medium text-[#141A16] mb-1.5"
                    >
                      تفاصيل الطلب أو ملاحظات إضافية
                    </label>
                    <textarea
                      id="res-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        mode === 'table'
                          ? 'مثال: تفضيل الصالة العائلية، أو طلب أطباق إضافية...'
                          : 'تفاصيل الطلب، العنوان داخل بني درار، أو أي ملاحظات خاصة...'
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F8F6] border border-[#D7DDD3] rounded-lg text-[#141A16] placeholder:text-[#6B766E] focus:outline-none focus:bg-white focus:border-[#0F5132] focus:ring-1 focus:ring-[#0F5132]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3F26] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
                  >
                    تأكيد الطلب
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
