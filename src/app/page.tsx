'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/product/ProductCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { categories, getNewProducts, getTopRatedProducts, products } from '@/data/mock';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Home() {
  const newProducts = getNewProducts(4);
  const topRatedProducts = getTopRatedProducts(3);
  const [activeCategory, setActiveCategory] = useState('fashion');
  const [currentSlide, setCurrentSlide] = useState(0);

  const categoryProducts = products.filter(p => {
    const cat = categories.find(c => c.slug === activeCategory);
    return cat && p.categoryId === cat.id;
  }).slice(0, 4);

  const bannerSlides = [
    { id: 1, color: 'bg-[#1e3a5f]', textColor: 'text-white', title: '신규 회원 특별 혜택', subtitle: '첫 구매 시 10% 할인 쿠폰 증정' },
    { id: 2, color: 'bg-[#2563eb]', textColor: 'text-white', title: '일본 인기 브랜드 입고', subtitle: '한정 수량 특가 진행중' },
    { id: 3, color: 'bg-[#1e40af]', textColor: 'text-white', title: '무료배송 이벤트', subtitle: '5만원 이상 구매 시 무료배송' },
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length);

  return (
    <>
      <Header />

      <main className="flex-1 bg-[#fafafa]">
        {/* 메인 히어로 섹션 */}
        <section className="py-6">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* 배너 슬라이더 */}
              <div className="lg:col-span-2">
                <div className="relative rounded-2xl overflow-hidden h-[300px] md:h-[380px]">
                  {bannerSlides.map((slide, index) => (
                    <div
                      key={slide.id}
                      className={`absolute inset-0 transition-opacity duration-500 ${slide.color} ${
                        index === currentSlide ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                        <h2 className={`text-2xl md:text-4xl font-bold mb-3 ${slide.textColor}`}>
                          {slide.title}
                        </h2>
                        <p className={`text-lg mb-6 ${slide.textColor} opacity-90`}>{slide.subtitle}</p>
                        <Link href="/products">
                          <Button className="bg-white hover:bg-gray-100 text-[#1e3a5f] rounded-full px-8 font-semibold">
                            쇼핑하기
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}

                  {/* 슬라이더 컨트롤 */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-white/80 rounded-full px-4 py-2">
                    <button onClick={prevSlide} className="hover:text-gray-600">
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <span className="text-sm font-medium">
                      {currentSlide + 1}/{bannerSlides.length}
                    </span>
                    <button onClick={nextSlide} className="hover:text-gray-600">
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* 로그인 위젯 */}
              <div className="hidden lg:block">
                <div className="bg-white rounded-2xl p-6 h-full border border-gray-100 shadow-sm">
                  <h3 className="text-lg font-semibold mb-4 text-center">로그인</h3>
                  <div className="space-y-3">
                    <Input placeholder="회원 아이디" className="rounded-lg" />
                    <Input type="password" placeholder="비밀번호" className="rounded-lg" />
                    <Button className="w-full bg-[#1e3a5f] hover:bg-[#0f1d2f] rounded-lg">
                      로그인
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full bg-[#FEE500] hover:bg-[#FEE500]/90 border-[#FEE500] text-[#3C1E1E] rounded-lg"
                    >
                      <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 3C6.477 3 2 6.477 2 10.5c0 2.47 1.607 4.647 4.033 5.905-.134.472-.861 3.04-.89 3.237 0 0-.017.139.073.192.09.053.196.024.196.024.258-.035 2.993-1.946 3.468-2.274.36.052.732.08 1.12.08 5.523 0 10-3.477 10-7.164C20 6.477 17.523 3 12 3z" />
                      </svg>
                      카카오 계정 로그인
                    </Button>
                  </div>
                  <div className="flex justify-center gap-4 mt-4 text-sm text-gray-500">
                    <Link href="/signup" className="hover:text-gray-700">회원가입</Link>
                    <span>|</span>
                    <Link href="/forgot-password" className="hover:text-gray-700">아이디/비번찾기</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 신상품 + 주간랭킹 섹션 */}
        <section className="py-6">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* 신상품 */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <h2 className="text-xl font-bold text-center mb-6">신상품</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {newProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                  <div className="text-center mt-6">
                    <Link href="/products?sort=newest">
                      <Button variant="outline" className="rounded-full px-8">
                        더보기 <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* 주간 랭킹 */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm h-full">
                  <h2 className="text-xl font-bold mb-6">주간 RANKING</h2>
                  <div className="space-y-4">
                    {topRatedProducts.map((product, index) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.slug}`}
                        className="flex items-center gap-3 group"
                      >
                        <span className={`
                          w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold text-white
                          ${index === 0 ? 'bg-red-500' : index === 1 ? 'bg-orange-400' : 'bg-gray-400'}
                        `}>
                          {index + 1}
                        </span>
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                          <Image
                            src={product.images[0]?.url || '/placeholder.jpg'}
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform"
                            sizes="64px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate group-hover:text-primary">
                            {product.name}
                          </p>
                          <p className="text-sm font-bold text-primary">
                            {new Intl.NumberFormat('ko-KR').format(product.price)}원
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 카테고리 BEST */}
        <section className="py-6">
          <div className="container mx-auto px-4">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-center mb-6 text-[#1e3a5f]">카테고리 BEST</h2>

              {/* 카테고리 탭 */}
              <div className="flex justify-center gap-2 mb-6">
                {categories.slice(0, 3).map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.slug)}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                      activeCategory === category.slug
                        ? 'bg-[#1e3a5f] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-[#e8f4fc]'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>

              {/* 상품 그리드 */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categoryProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* HOT SALE + 공지사항 */}
        <section className="py-6">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* HOT SALE */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h2 className="text-xl font-bold mb-4 text-[#2563eb]">HOT SALE</h2>
                {products.filter(p => p.originalPrice).slice(0, 1).map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="flex items-center gap-4 group"
                  >
                    <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                      <Image
                        src={product.images[0]?.url || '/placeholder.jpg'}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform"
                        sizes="96px"
                      />
                    </div>
                    <div>
                      <p className="font-medium group-hover:text-primary">{product.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-lg font-bold">
                          {new Intl.NumberFormat('ko-KR').format(product.price)}원
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">
                            {new Intl.NumberFormat('ko-KR').format(product.originalPrice)}원
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* 공지사항 */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold">공지사항</h2>
                  <Button variant="outline" size="sm" className="rounded-full text-xs">
                    더보기
                  </Button>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-center justify-between text-sm">
                    <span className="truncate">일본의 모든것을 빠르고 안전하게 디깅재팬...</span>
                    <span className="text-gray-400 flex-shrink-0 ml-4">24.01.15</span>
                  </li>
                  <li className="flex items-center justify-between text-sm">
                    <span className="truncate">배송 지연 안내 (설 연휴)</span>
                    <span className="text-gray-400 flex-shrink-0 ml-4">24.01.10</span>
                  </li>
                  <li className="flex items-center justify-between text-sm">
                    <span className="truncate">신규 브랜드 입점 안내</span>
                    <span className="text-gray-400 flex-shrink-0 ml-4">24.01.05</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 네이버 스마트스토어 배너 */}
        <section className="py-6">
          <div className="container mx-auto px-4">
            <Link
              href="#"
              className="block bg-[#03C75A] rounded-2xl p-6 text-center text-white hover:bg-[#03C75A]/90 transition-colors"
            >
              <p className="text-lg font-semibold">디깅재팬 네이버 스마트스토어로 바로가기</p>
            </Link>
          </div>
        </section>

        {/* 혜택 안내 */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4">
                <span className="text-3xl mb-2 block">🚀</span>
                <p className="text-sm font-medium">빠른 배송</p>
                <p className="text-xs text-gray-500">평균 5-7일</p>
              </div>
              <div className="p-4">
                <span className="text-3xl mb-2 block">✅</span>
                <p className="text-sm font-medium">정품 보장</p>
                <p className="text-xs text-gray-500">100% 정품</p>
              </div>
              <div className="p-4">
                <span className="text-3xl mb-2 block">💰</span>
                <p className="text-sm font-medium">무료 배송</p>
                <p className="text-xs text-gray-500">5만원 이상</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
