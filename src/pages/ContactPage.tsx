import { ChevronDown, Clock, MapPin, Phone, Truck } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const faqs = [
  {
    q: 'ส้มลิ้มใส่วัตถุกันเสียหรือแป้งผสมหรือไม่?',
    a: 'ไม่ใส่ครับ ส้มลิ้มผลิตจากเนื้อมะม่วงสุกธรรมชาติ 100% ไม่ผสมแป้ง ไม่แต่งสีสังเคราะห์ และไม่ใส่วัตถุกันเสีย',
  },
  {
    q: 'สามารถเก็บรักษาได้นานแค่ไหน?',
    a: 'ที่อุณหภูมิห้องในภาชนะปิดสนิทเก็บได้นาน 3–4 สัปดาห์ และหากแช่ในตู้เย็นช่องธรรมดาสามารถเก็บได้นาน 2–3 เดือนครับ',
  },
  {
    q: 'สั่งซื้อสินค้าได้ทางช่องทางใดบ้าง?',
    a: 'สามารถกดปุ่ม "สั่งซื้อผ่าน TikTok Shop" บนหน้าสินค้าแต่ละชิ้นได้เลยครับ ระบบจะพาไปยังหน้าร้านค้าอย่างเป็นทางการของส้มลิ้ม พร้อมโปรโมชันส่งฟรี',
  },
  {
    q: 'ใช้เวลาจัดส่งกี่วัน?',
    a: 'จัดส่งสินค้าทุกวันจันทร์–เสาร์ ตัดรอบ 13:00 น. กรุงเทพฯ และปริมณฑลได้รับภายใน 1–2 วันทำการ ต่างจังหวัด 2–3 วันทำการครับ',
  },
];

export function ContactPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-transparent">
      {/* Header */}
      <section className="border-b border-orange-100/80 bg-[#FFF6EE]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="text-xs text-zinc-400 flex items-center gap-1.5 mb-3">
            <Link to="/" className="hover:text-orange-600 transition-colors">
              หน้าแรก
            </Link>
            <span>/</span>
            <span className="text-zinc-700 font-medium">ติดต่อเรา</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900">
            ติดต่อเรา
          </h1>
          <p className="text-base text-zinc-500 max-w-2xl mt-3 leading-relaxed">
            สอบถามข้อมูลสินค้า การจัดส่ง หรือสั่งทำชุดของฝากจำนวนมาก สามารถติดต่อทีมงานส้มลิ้มได้ตามช่องทางด้านล่าง
          </p>
        </div>
      </section>

      {/* Contact Info + Map Placeholder */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-zinc-200/80 rounded-3xl p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-zinc-900">ที่อยู่ร้านและโรงอบส้มลิ้ม</h2>
                  <p className="text-sm text-zinc-500 mt-1 leading-relaxed">
                    88/12 หมู่ 4 ต.วังน้ำเย็น อ.บางแพ จ.ราชบุรี 70160
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-zinc-100">
                <div className="w-10 h-10 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-zinc-900">เบอร์โทรศัพท์</h2>
                  <p className="text-sm text-zinc-500 mt-1">089-123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-zinc-100">
                <div className="w-10 h-10 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-zinc-900">เวลาทำการ</h2>
                  <p className="text-sm text-zinc-500 mt-1">ทุกวัน 08:30 – 18:00 น.</p>
                </div>
              </div>
            </div>

            {/* Shipping Policy Summary */}
            <div
              id="shipping"
              className="bg-orange-50/70 border border-orange-200/70 rounded-3xl p-6 space-y-2"
            >
              <div className="flex items-center gap-2 text-orange-700 font-semibold text-sm">
                <Truck className="w-4 h-4" />
                <span>นโยบายการจัดส่งสินค้า</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                จัดส่งฟรีทั่วประเทศผ่าน TikTok Shop แพ็กบรรจุภัณฑ์ซีลสุญญากาศพร้อมกันกระแทกทุกกล่อง
                จัดส่งทุกวันจันทร์–เสาร์ ตัดรอบ 13:00 น.
              </p>
            </div>
          </div>

          {/* Right Map Placeholder */}
          <div
            id="map"
            className="lg:col-span-7 bg-[#F7F7F6] border border-zinc-200/80 rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center min-h-[340px]"
          >
            <div className="w-14 h-14 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-orange-600 shadow-sm mb-4">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-zinc-900">แผนที่ร้านส้มลิ้ม (อ.บางแพ จ.ราชบุรี)</h3>
            <p className="text-sm text-zinc-500 max-w-md mt-1.5">
              พิกัด 13.6889° N, 99.9295° E — เปิดต้อนรับลูกค้าทุกวัน หรือสั่งออนไลน์ได้สะดวกผ่าน TikTok Shop
            </p>
            <a
              href="https://maps.google.com/?q=Bang+Phae+Ratchaburi"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-zinc-200 hover:border-orange-500 text-xs font-semibold text-zinc-800 hover:text-orange-600 transition-colors"
            >
              เปิดใน Google Maps →
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider">FAQ</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 mt-1">คำถามที่พบบ่อย</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="bg-white border border-zinc-200/80 rounded-2xl overflow-hidden transition-colors hover:border-orange-200"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-zinc-900">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-zinc-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-orange-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-zinc-600 leading-relaxed border-t border-zinc-100 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
