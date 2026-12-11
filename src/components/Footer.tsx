import { MapPin, Phone, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-zinc-50 border-t border-zinc-200/80 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="text-2xl font-bold tracking-tight text-zinc-900 inline-block">
              ส้มลิ้ม<span className="text-orange-600">.</span>
            </Link>
            <p className="text-sm text-zinc-500 leading-relaxed">
              มะม่วงกวนส้มลิ้มแท้จากธรรมชาติ 100% คัดสรรมะม่วงสุกคุณภาพ กวนด้วยความพิถีพิถันทุกขั้นตอน
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.tiktok.com/@somlim.official"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="px-3.5 py-1.5 rounded-full bg-white border border-zinc-200 text-xs font-medium text-zinc-700 hover:border-orange-500 hover:text-orange-600 transition-colors"
              >
                TikTok
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="px-3.5 py-1.5 rounded-full bg-white border border-zinc-200 text-xs font-medium text-zinc-700 hover:border-orange-500 hover:text-orange-600 transition-colors"
              >
                Facebook
              </a>
              <a
                href="https://line.me"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LINE"
                className="px-3.5 py-1.5 rounded-full bg-white border border-zinc-200 text-xs font-medium text-zinc-700 hover:border-orange-500 hover:text-orange-600 transition-colors"
              >
                LINE
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 mb-4">เมนูลัด</h3>
            <ul className="space-y-2.5 text-sm text-zinc-500">
              <li>
                <Link to="/" className="hover:text-orange-600 transition-colors">
                  หน้าแรก
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-orange-600 transition-colors">
                  สินค้าของเรา
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-orange-600 transition-colors">
                  เกี่ยวกับเรา
                </Link>
              </li>
              <li>
                <Link to="/articles" className="hover:text-orange-600 transition-colors">
                  บทความ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-orange-600 transition-colors">
                  ติดต่อเรา
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Info */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 mb-4">บริการลูกค้า</h3>
            <ul className="space-y-2.5 text-sm text-zinc-500">
              <li className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-orange-600 shrink-0" />
                <span>จัดส่งฟรีทั่วประเทศผ่าน TikTok Shop</span>
              </li>
              <li>
                <Link to="/contact#shipping" className="hover:text-orange-600 transition-colors">
                  นโยบายการส่งสินค้า
                </Link>
              </li>
              <li>
                <Link to="/contact#faq" className="hover:text-orange-600 transition-colors">
                  คำถามที่พบบ่อย (FAQ)
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 mb-4">ติดต่อส้มลิ้ม</h3>
            <ul className="space-y-3 text-sm text-zinc-500">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span>88/12 หมู่ 4 ต.วังน้ำเย็น อ.บางแพ จ.ราชบุรี 70160</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-orange-600 shrink-0" />
                <span>089-123-4567</span>
              </li>
              <li>
                <Link
                  to="/contact#map"
                  className="inline-flex items-center text-xs font-medium text-orange-600 hover:text-orange-700"
                >
                  ดูแผนที่ร้าน →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>© {new Date().getFullYear()} ส้มลิ้ม (Somlim). สงวนลิขสิทธิ์.</p>
          <p>มะม่วงกวนส้มลิ้มแท้จากธรรมชาติ</p>
        </div>
      </div>
    </footer>
  );
}
