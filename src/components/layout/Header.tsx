'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Search, Heart, ShoppingCart, User, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { categories } from '@/data/mock';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { totalItems: cartItemCount } = useCart();
  const { totalItems: wishlistItemCount } = useWishlist();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* 상단 안내바 */}
      <div className="bg-[#1e3a5f] text-white text-sm py-2">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="text-[#60a5fa]">🔊</span>
            <span>일본의 모든것을 빠르고 안전하게 디깅재팬에서!</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-gray-300">
            <Link href="/login" className="hover:text-white">로그인</Link>
            <Link href="/signup" className="hover:text-white">회원 가입</Link>
            <Link href="/mypage" className="hover:text-white">마이페이지</Link>
            <Link href="/cs" className="hover:text-white">고객센터</Link>
          </div>
        </div>
      </div>

      {/* 메인 헤더 */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* 모바일 메뉴 */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="rounded-full border border-gray-200">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px]">
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/" className="text-lg font-semibold hover:text-gray-600">
                  홈
                </Link>
                <Link href="/products" className="text-lg font-semibold hover:text-gray-600">
                  전체보기
                </Link>
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/products?category=${category.slug}`}
                    className="text-gray-600 hover:text-gray-900"
                  >
                    {category.name}
                  </Link>
                ))}
                <div className="border-t pt-4 mt-4">
                  <Link href="/login" className="block text-gray-600 hover:text-gray-900 mb-2">
                    로그인
                  </Link>
                  <Link href="/signup" className="block text-gray-600 hover:text-gray-900">
                    회원가입
                  </Link>
                </div>
              </nav>
            </SheetContent>
          </Sheet>

          {/* 로고 */}
          <Link href="/" className="flex-shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🇯🇵</span>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight text-[#1e3a5f]">
                디깅재팬
              </h1>
            </div>
          </Link>

          {/* 검색바 - 데스크톱 */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <Input
                type="text"
                placeholder="검색어를 입력하세요."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-12 h-12 rounded-full border-2 border-gray-200 focus:border-gray-400 pl-5"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1 h-10 w-10 rounded-full bg-[#1e3a5f] hover:bg-[#0f1d2f]"
              >
                <Search className="h-4 w-4 text-white" />
              </Button>
            </div>
          </form>

          {/* 아이콘 버튼들 */}
          <div className="flex items-center gap-2">
            {/* 모바일 검색 토글 */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden rounded-full border border-gray-200"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              {isSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
            </Button>

            <Link href="/wishlist">
              <Button variant="ghost" size="icon" className="relative rounded-full border border-gray-200 w-11 h-11">
                <Heart className="h-5 w-5" />
                {wishlistItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {wishlistItemCount > 99 ? '99+' : wishlistItemCount}
                  </span>
                )}
              </Button>
            </Link>

            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative rounded-full border border-gray-200 w-11 h-11">
                <ShoppingCart className="h-5 w-5" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#2563eb] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItemCount > 99 ? '99+' : cartItemCount}
                  </span>
                )}
              </Button>
            </Link>

            <Link href="/login" className="hidden md:block">
              <Button variant="ghost" size="icon" className="rounded-full border border-gray-200 w-11 h-11">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>

        {/* 모바일 검색바 */}
        {isSearchOpen && (
          <form onSubmit={handleSearch} className="md:hidden pb-4">
            <div className="relative">
              <Input
                type="text"
                placeholder="검색어를 입력하세요."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-12 h-12 rounded-full border-2 border-gray-200 pl-5"
                autoFocus
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1 h-10 w-10 rounded-full bg-[#1e3a5f] hover:bg-[#0f1d2f]"
              >
                <Search className="h-4 w-4 text-white" />
              </Button>
            </div>
          </form>
        )}
      </div>

      {/* 카테고리 네비게이션 - 데스크톱 */}
      <nav className="hidden md:block border-t border-gray-100 bg-white">
        <div className="container mx-auto px-4">
          <ul className="flex items-center gap-8 h-12">
            <li>
              <Link
                href="/products"
                className="text-sm font-semibold text-gray-900 hover:text-gray-600 transition-colors"
              >
                전체보기
              </Link>
            </li>
            <li>
              <Link
                href="/products?sale=true"
                className="text-sm font-semibold text-[#2563eb] hover:text-[#1d4ed8] transition-colors"
              >
                SALE
              </Link>
            </li>
            {categories.slice(0, 4).map((category) => (
              <li key={category.id}>
                <Link
                  href={`/products?category=${category.slug}`}
                  className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  {category.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/cs"
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                CS CENTER
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
