'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/core/utils/cn';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet';
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
  NavigationMenuContent,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import {
  Leaf,
  Menu,
  ShoppingCart,
  LogIn,
  Phone,
  ChevronRight,
  ChevronDown,
  Tractor,
  Droplet,
  Sprout,
  Sun,
  Search,
  MapPin,
  Truck,
  Tag,
  Newspaper,
  Flame,
  LayoutGrid,
} from 'lucide-react';

// ─── Data ────────────────────────────────────────────────────────────────────

const categories = [
  { label: 'Cây trồng & Hạt giống', href: '/products/cay-trong', icon: Sprout },
  { label: 'Máy móc nông nghiệp', href: '/products/may-moc', icon: Tractor },
  { label: 'Phân bón & Thuốc BVTV', href: '/products/phan-bon', icon: Droplet },
  { label: 'Hệ thống tưới tiêu', href: '/products/tuoi', icon: Sun },
  { label: 'Dụng cụ nhà vườn', href: '/products/dung-cu', icon: Tag },
  { label: 'Thức ăn chăn nuôi', href: '/products/chan-nuoi', icon: Leaf },
];

const navLinks = [
  { label: 'Trang chủ', href: '/', icon: Leaf },
  { label: 'Sản phẩm', href: '/products', icon: Tag, hasSubmenu: true },
  { label: 'Khuyến mãi', href: '/promotions', icon: Flame, badge: 'HOT' },
  { label: 'Tin tức', href: '/news', icon: Newspaper },
  { label: 'Liên hệ', href: '/contact', icon: Phone },
];

const searchSuggestions = [
  'Phân bón NPK', 'Máy cày mini', 'Hạt giống rau', 'Thuốc trừ sâu', 'Tưới nhỏ giọt',
];

// ─── Top Bar ─────────────────────────────────────────────────────────────────

function TopBar() {
  return (
    <div className="hidden md:block bg-[hsl(146,64%,20%)] text-white/90 text-xs">
      <div className="container mx-auto flex items-center justify-between px-4 h-8">
        <div className="flex items-center gap-5">
          <a href="tel:18001234" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Phone className="h-3 w-3" />
            <span>Hotline: <strong>1800 1234</strong></span>
          </a>
          <span className="text-white/30">|</span>
          <span className="flex items-center gap-1.5">
            <Truck className="h-3 w-3" />
            Giao hàng toàn quốc
          </span>
          <span className="text-white/30">|</span>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3 w-3" />
            Hỗ trợ T2–CN: 7h–21h
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/track-order" className="hover:text-white transition-colors">
            Theo dõi đơn hàng
          </Link>
          <span className="text-white/30">|</span>
          <Link href="/register" className="hover:text-white transition-colors">
            Đăng ký
          </Link>
          <span className="text-white/30">|</span>
          <Link href="/admin/login" className="hover:text-white transition-colors flex items-center gap-1">
            <LogIn className="h-3 w-3" />
            Đăng nhập
          </Link>
        </div>
      </div>
    </div>
  );
}

// ─── Search Box ───────────────────────────────────────────────────────────────

function SearchBox() {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  return (
    <div className="relative flex-1 max-w-2xl">
      <div
        className={cn(
          'flex items-center rounded-xl border-2 overflow-hidden transition-all duration-200 bg-white',
          focused ? 'border-primary shadow-md shadow-primary/15' : 'border-border hover:border-primary/50'
        )}
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          placeholder="Tìm kiếm sản phẩm nông nghiệp..."
          className="flex-1 px-4 py-2.5 text-sm outline-none bg-transparent text-foreground placeholder:text-muted-foreground"
        />
        <button className="flex items-center justify-center h-full px-5 bg-primary hover:bg-[hsl(146,64%,20%)] transition-colors">
          <Search className="h-4.5 w-4.5 text-primary-foreground" />
        </button>
      </div>

      {/* Suggestions dropdown */}
      <AnimatePresence>
        {focused && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-border rounded-xl shadow-xl z-50 overflow-hidden"
          >
            <div className="px-3 pt-2.5 pb-1 text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">
              Tìm kiếm phổ biến
            </div>
            {searchSuggestions.map((s) => (
              <button
                key={s}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm text-foreground hover:bg-accent/50 transition-colors"
                onMouseDown={() => setQuery(s)}
              >
                <Search className="h-3.5 w-3.5 text-muted-foreground" />
                {s}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Category Mega Menu ───────────────────────────────────────────────────────

function CategoryMegaMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        className={cn(
          'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200',
          open
            ? 'bg-primary text-primary-foreground'
            : 'bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground'
        )}
      >
        <LayoutGrid className="h-4 w-4" />
        <span>Tất cả danh mục</span>
        <ChevronDown className={cn('h-3.5 w-3.5 transition-transform duration-200', open && 'rotate-180')} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className="absolute top-full left-0 mt-1 w-64 bg-white border border-border rounded-xl shadow-xl z-50 overflow-hidden py-2"
          >
            {categories.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/80 hover:bg-primary/5 hover:text-primary transition-colors group"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <cat.icon className="h-3.5 w-3.5" />
                </div>
                <span className="flex-1">{cat.label}</span>
                <ChevronRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
            <div className="mx-4 my-1.5 border-t border-border/50" />
            <Link
              href="/categories"
              className="flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-primary hover:underline"
            >
              Xem tất cả danh mục
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Desktop Nav Link ─────────────────────────────────────────────────────────

function DesktopNavLink({
  href,
  label,
  isActive,
  badge,
}: {
  href: string;
  label: string;
  isActive: boolean;
  badge?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'relative flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg',
        isActive
          ? 'text-primary bg-primary/5'
          : 'text-foreground/70 hover:text-primary hover:bg-primary/5'
      )}
    >
      {label}
      {badge && (
        <span className="ml-0.5 rounded-full bg-destructive px-1.5 py-0.5 text-[10px] font-bold text-white leading-none">
          {badge}
        </span>
      )}
      {isActive && (
        <motion.span
          layoutId="nav-indicator"
          className="absolute -bottom-1.5 left-4 right-4 h-0.5 bg-primary rounded-full"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}
    </Link>
  );
}

// ─── Products Submenu ─────────────────────────────────────────────────────────

function ProductsSubmenu({ isActive }: { isActive: boolean }) {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger
        className={cn(
          'relative h-auto px-4 py-2 text-sm font-medium rounded-lg bg-transparent transition-all duration-200',
          isActive
            ? 'text-primary bg-primary/5'
            : 'text-foreground/70 hover:text-primary hover:bg-primary/5'
        )}
      >
        Sản phẩm
        {isActive && (
          <motion.span
            layoutId="nav-indicator"
            className="absolute -bottom-1.5 left-4 right-4 h-0.5 bg-primary rounded-full"
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          />
        )}
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="w-130 p-4 grid grid-cols-2 gap-2">
          <div className="col-span-2 mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground px-1">
            Danh mục nổi bật
          </div>
          {categories.map((cat) => (
            <NavigationMenuLink key={cat.href} asChild>
              <Link
                href={cat.href}
                className="flex items-center gap-3 rounded-xl p-3 hover:bg-primary/5 transition-colors group"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <cat.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">{cat.label}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Xem tất cả →</div>
                </div>
              </Link>
            </NavigationMenuLink>
          ))}
          <div className="col-span-2 mt-1 pt-3 border-t border-border/50">
            <NavigationMenuLink asChild>
              <Link
                href="/products"
                className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-primary/5 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Xem toàn bộ sản phẩm
                <ChevronRight className="h-4 w-4" />
              </Link>
            </NavigationMenuLink>
          </div>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}

// ─── Mobile Nav ───────────────────────────────────────────────────────────────

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const [catExpanded, setCatExpanded] = useState(false);

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="left" className="w-75 sm:w-85 p-0 flex flex-col">
        {/* Header */}
        <SheetHeader className="px-5 py-4 border-b bg-primary">
          <SheetTitle className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
              <Leaf className="h-5 w-5 text-white" />
            </div>
            <span className="text-white text-lg font-bold">Nông Sản 24h</span>
          </SheetTitle>
        </SheetHeader>

        {/* Search */}
        <div className="px-4 py-3 border-b">
          <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Tìm kiếm..."
              className="flex-1 text-sm outline-none bg-transparent placeholder:text-muted-foreground"
            />
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          {navLinks.map((item, i) => {
            const isActive = pathname === item.href;
            if (item.hasSubmenu) {
              return (
                <div key={item.href}>
                  <button
                    onClick={() => setCatExpanded(!catExpanded)}
                    className={cn(
                      'flex items-center gap-3 w-full rounded-xl px-3 py-2.5 text-sm font-medium transition-colors text-left',
                      isActive ? 'bg-primary/10 text-primary' : 'text-foreground/75 hover:bg-accent/50 hover:text-foreground'
                    )}
                  >
                    <div className={cn('flex h-8 w-8 items-center justify-center rounded-lg', isActive ? 'bg-primary/15 text-primary' : 'bg-muted text-muted-foreground')}>
                      <item.icon className="h-4 w-4" />
                    </div>
                    <span className="flex-1">{item.label}</span>
                    <ChevronDown className={cn('h-4 w-4 text-muted-foreground transition-transform', catExpanded && 'rotate-180')} />
                  </button>
                  <AnimatePresence>
                    {catExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="ml-11 mt-1 space-y-1 overflow-hidden"
                      >
                        {categories.map((cat) => (
                          <SheetClose key={cat.href} asChild>
                            <Link
                              href={cat.href}
                              className="flex items-center gap-2 px-3 py-2 text-sm text-foreground/70 rounded-lg hover:bg-primary/5 hover:text-primary transition-colors"
                            >
                              <cat.icon className="h-3.5 w-3.5" />
                              {cat.label}
                            </Link>
                          </SheetClose>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }
            return (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <SheetClose asChild>
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                      isActive ? 'bg-primary/10 text-primary' : 'text-foreground/75 hover:bg-accent/50 hover:text-foreground'
                    )}
                  >
                    <div className={cn('flex h-8 w-8 items-center justify-center rounded-lg', isActive ? 'bg-primary/15 text-primary' : 'bg-muted text-muted-foreground')}>
                      <item.icon className="h-4 w-4" />
                    </div>
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="rounded-full bg-destructive px-2 py-0.5 text-[10px] font-bold text-white">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </SheetClose>
              </motion.div>
            );
          })}
        </nav>

        {/* Footer actions */}
        <div className="border-t px-4 py-4 space-y-2">
          <SheetClose asChild>
            <Button variant="outline" className="w-full gap-2" asChild>
              <Link href="/cart">
                <ShoppingCart className="h-4 w-4" />
                Giỏ hàng
              </Link>
            </Button>
          </SheetClose>
          <SheetClose asChild>
            <Button className="w-full gap-2" asChild>
              <Link href="/admin/login">
                <LogIn className="h-4 w-4" />
                Đăng nhập
              </Link>
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}

// ─── Main Navbar ──────────────────────────────────────────────────────────────

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* 1. Top bar */}
      <TopBar />

      {/* 2. Main bar: Logo + Search + Cart */}
      <div className="bg-white border-b border-border/60 shadow-sm">
        <div className="container mx-auto flex items-center gap-4 px-4 md:px-6 h-17">
          {/* Mobile menu trigger */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden shrink-0"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2.5 shrink-0">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 350, damping: 15 }}
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary shadow-md shadow-primary/25"
            >
              <Leaf className="h-6 w-6 text-primary-foreground" />
            </motion.div>
            <div className="hidden sm:block">
              <div className="text-lg font-extrabold tracking-tight text-foreground leading-tight group-hover:text-primary transition-colors">
                Nông Sản 24h
              </div>
              <div className="text-[10px] text-muted-foreground leading-tight font-medium">
                Vật tư nông nghiệp chính hãng
              </div>
            </div>
          </Link>

          {/* Search box (desktop) */}
          <div className="hidden md:flex flex-1">
            <SearchBox />
          </div>

          {/* Right actions */}
          <div className="ml-auto md:ml-0 flex items-center gap-1.5">
            {/* Mobile search icon */}
            <Button variant="ghost" size="icon" className="md:hidden">
              <Search className="h-5 w-5" />
            </Button>

            {/* Cart */}
            <motion.div whileTap={{ scale: 0.92 }}>
              <Button variant="ghost" size="icon" className="relative" asChild>
                <Link href="/cart">
                  <ShoppingCart className="h-5 w-5" />
                  <span className="absolute -top-0.5 -right-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground shadow ring-2 ring-white">
                    0
                  </span>
                </Link>
              </Button>
            </motion.div>

            {/* Login (desktop) */}
            <Button
              variant="default"
              size="sm"
              className="hidden md:inline-flex gap-1.5 rounded-xl shadow-sm"
              asChild
            >
              <Link href="/admin/login">
                <LogIn className="h-4 w-4" />
                Đăng nhập
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* 3. Category nav bar (desktop only) */}
      <div className="hidden md:block bg-white/95 backdrop-blur-sm border-b border-border/40">
        <div className="container mx-auto flex items-center gap-2 px-4 md:px-6 h-10">
          {/* All categories dropdown */}
          <CategoryMegaMenu />

          <div className="w-px h-5 bg-border/60 mx-1" />

          {/* Nav links */}
          <NavigationMenu>
            <NavigationMenuList className="gap-1">
              {navLinks.map((item) => {
                if (item.hasSubmenu) {
                  return (
                    <ProductsSubmenu key={item.href} isActive={pathname.startsWith(item.href)} />
                  );
                }
                return (
                  <NavigationMenuItem key={item.href}>
                    <DesktopNavLink
                      href={item.href}
                      label={item.label}
                      isActive={pathname === item.href}
                      badge={item.badge}
                    />
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>

      {/* Mobile menu */}
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
