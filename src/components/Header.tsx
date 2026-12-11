import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

const navItems = [
  { label: 'หน้าแรก', to: '/' },
  { label: 'สินค้าของเรา', to: '/products' },
  { label: 'เกี่ยวกับเรา', to: '/about' },
  { label: 'บทความ', to: '/articles' },
  { label: 'ติดต่อเรา', to: '/contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    navigate(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : '/products');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFBF7]/75 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left Cluster: Search Circle + Logo + Separate Floating Nav Pills (Hollis. Navbar style) */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="ค้นหาสินค้า"
            className="w-11 h-11 rounded-full bg-zinc-950 hover:bg-orange-600 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-sm"
          >
            {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>

          <Link
            to="/"
            className="text-2xl font-bold tracking-tight text-zinc-900 flex items-center shrink-0"
          >
            ส้มลิ้ม<span className="text-orange-600">.</span>
          </Link>

          {/* Individual Floating Pills right next to the logo */}
          <nav className="hidden lg:flex items-center gap-2 ml-2" aria-label="เมนูหลัก">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-orange-600 text-white shadow-sm shadow-orange-600/20'
                      : 'bg-white/80 hover:bg-white backdrop-blur-md text-zinc-700 hover:text-orange-600 border border-white/90 shadow-[0_2px_10px_rgba(0,0,0,0.04)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Right: Signature Split Pill CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <a
            href="https://www.tiktok.com/@somlim.official"
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden sm:inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-white/85 hover:bg-white backdrop-blur-md border border-white/90 text-zinc-900 text-xs sm:text-sm font-medium transition-all shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
          >
            <span className="font-semibold text-zinc-800 group-hover:text-orange-600 transition-colors">
              TikTok Shop
            </span>
            <span className="w-8 h-8 rounded-full bg-orange-600 group-hover:bg-zinc-950 text-white flex items-center justify-center transition-colors">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="เปิดเมนู"
            className="lg:hidden w-10 h-10 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-800 flex items-center justify-center transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-zinc-100 bg-white px-4 sm:px-6 lg:px-8 py-4">
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ค้นหามะม่วงกวนส้มลิ้ม เช่น สูตรดั้งเดิม, ดอกไม้, ของฝาก..."
                autoFocus
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-zinc-100 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/40 focus:bg-white border border-transparent focus:border-orange-300"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium transition-colors cursor-pointer"
            >
              ค้นหา
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-zinc-100 bg-white px-4 py-5 space-y-3">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-2xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-orange-600 text-white'
                      : 'bg-zinc-50 text-zinc-800 hover:bg-orange-50 hover:text-orange-600'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <a
            href="https://www.tiktok.com/@somlim.official"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-zinc-900 text-white text-sm font-medium"
          >
            <span>สั่งซื้อผ่าน TikTok Shop</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
