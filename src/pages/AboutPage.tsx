import { ArrowRight, Award, Leaf, Sparkles, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';

const highlights = [
  {
    icon: Award,
    title: 'มะม่วงคุณภาพ',
    description: 'คัดสรรมะม่วงน้ำดอกไม้และแก้วขมิ้นสุกธรรมชาติจากสวนในจังหวัดราชบุรีและใกล้เคียง',
  },
  {
    icon: Sparkles,
    title: 'รูปทรงเอกลักษณ์',
    description: 'ออกแบบทั้งแบบม้วนคลาสสิกและทรงดอกไม้พอดีคำ ทานสะดวก ไม่เลอะมือ',
  },
  {
    icon: Leaf,
    title: 'ธรรมชาติ 100%',
    description: 'ปราศจากแป้ง สีสังเคราะห์ และวัตถุกันเสีย ให้รสชาติแท้ของมะม่วงสุกเต็มคำ',
  },
  {
    icon: Truck,
    title: 'ส่งฟรีทั่วไทย',
    description: 'สั่งซื้อง่ายผ่าน TikTok Shop พร้อมบริการจัดส่งฟรีและแพ็กกันกระแทกอย่างดี',
  },
];

export function AboutPage() {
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
            <span className="text-zinc-700 font-medium">เกี่ยวกับเรา</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900">
            เกี่ยวกับ<span className="text-orange-600">ส้มลิ้ม</span>
          </h1>
          <p className="text-base text-zinc-500 max-w-2xl mt-3 leading-relaxed">
            จากสวนสู่การกวนแบบพิถีพิถัน — ความตั้งใจที่จะส่งต่อรสชาติมะม่วงกวนไทยแท้ในรูปแบบที่สะอาด ทันสมัย และเข้าถึงง่าย
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-[2.5rem] overflow-hidden bg-[#F7F7F6] border border-zinc-200/70 aspect-[4/3]">
              <img
                src={assetUrl('images/story-orchard.png')}
                alt="จากสวนสู่การกวนแบบพิถีพิถัน ส้มลิ้ม"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex px-3.5 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-semibold">
              Our Story
            </span>
            <h2 className="text-3xl font-bold text-zinc-900 leading-snug">
              จากสวนสู่การกวนแบบพิถีพิถัน
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              “ส้มลิ้ม” เกิดขึ้นจากความหลงใหลในขนมไทยพื้นบ้านอย่างมะม่วงกวน ที่ใครหลายคนคุ้นเคยตั้งแต่วัยเด็ก
              เราต้องการยกระดับความอร่อยดั้งเดิมให้ตอบโจทย์ไลฟ์สไตล์ยุคใหม่ ทั้งในเรื่องความสะอาด การควบคุมคุณภาพ
              และบรรจุภัณฑ์ที่พกพาง่ายหรือมอบเป็นของฝากได้ทันที
            </p>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              ทุกหม้อกวนของส้มลิ้มใช้เนื้อมะม่วงสุกแท้ 100% กวนด้วยไฟอ่อนต่อเนื่องกว่า 6 ชั่วโมง
              ก่อนนำไปอบแห้งในโรงอบพลังงานแสงอาทิตย์ระบบปิด ปลอดฝุ่นและแมลง เพื่อคงสีทองอำพันตามธรรมชาติและกลิ่นหอมละมุนไว้ในทุกคำ
            </p>
            <div className="pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold transition-colors"
              >
                <span>เลือกชมสินค้าของเรา</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Brand Highlights */}
      <section className="border-t border-zinc-100 bg-zinc-50/60 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider">
              มาตรฐานของเรา
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 mt-1">
              4 จุดเด่นที่ลูกค้าไว้วางใจ
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-zinc-200/80 rounded-3xl p-6"
                >
                  <div className="w-11 h-11 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-zinc-900">{item.title}</h3>
                  <p className="text-sm text-zinc-500 mt-2 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
