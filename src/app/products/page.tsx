'use client';

import { useSearchParams } from 'next/navigation';
import { useState, useMemo, Suspense } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/product/ProductCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  categories,
  products,
  searchProducts,
  getProductsByCategory,
  getCategoryBySlug,
} from '@/data/mock';
import { Search, SlidersHorizontal, X } from 'lucide-react';

type SortOption = 'newest' | 'popular' | 'price_low' | 'price_high';

function ProductsContent() {
  const searchParams = useSearchParams();
  const categorySlug = searchParams.get('category');
  const searchQuery = searchParams.get('search') || '';
  const sortParam = searchParams.get('sort') as SortOption | null;

  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [sortBy, setSortBy] = useState<SortOption>(sortParam || 'newest');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categorySlug);

  const currentCategory = selectedCategory ? getCategoryBySlug(selectedCategory) : null;

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 카테고리 필터
    if (selectedCategory) {
      const category = getCategoryBySlug(selectedCategory);
      if (category) {
        result = getProductsByCategory(category.id);
      }
    }

    // 검색 필터
    if (localSearch) {
      const searchResults = searchProducts(localSearch);
      result = result.filter((p) => searchResults.some((sr) => sr.id === p.id));
    }

    // 정렬
    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'popular':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'price_low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_high':
        result.sort((a, b) => b.price - a.price);
        break;
    }

    return result;
  }, [selectedCategory, localSearch, sortBy]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // 검색은 이미 useMemo에서 처리됨
  };

  const clearFilters = () => {
    setSelectedCategory(null);
    setLocalSearch('');
    setSortBy('newest');
  };

  return (
    <>
      <Header />

      <main className="flex-1 bg-muted min-h-screen">
        <div className="container mx-auto px-4 py-8">
          {/* 페이지 타이틀 */}
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              {currentCategory ? currentCategory.name : '전체 상품'}
            </h1>
            <p className="text-muted-foreground">
              {currentCategory
                ? currentCategory.description
                : '디깅재팬의 모든 상품을 만나보세요'}
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* 사이드바 필터 - 데스크톱 */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="bg-white rounded-lg p-6 sticky top-32">
                <h2 className="font-semibold mb-4">카테고리</h2>
                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => setSelectedCategory(null)}
                      className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                        !selectedCategory
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-muted'
                      }`}
                    >
                      전체
                    </button>
                  </li>
                  {categories.map((category) => (
                    <li key={category.id}>
                      <button
                        onClick={() => setSelectedCategory(category.slug)}
                        className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                          selectedCategory === category.slug
                            ? 'bg-primary text-primary-foreground'
                            : 'hover:bg-muted'
                        }`}
                      >
                        {category.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* 메인 콘텐츠 */}
            <div className="flex-1">
              {/* 필터 바 */}
              <div className="bg-white rounded-lg p-4 mb-6 flex flex-wrap items-center gap-4">
                {/* 검색 */}
                <form onSubmit={handleSearch} className="flex-1 min-w-[200px]">
                  <div className="relative">
                    <Input
                      type="text"
                      placeholder="상품 검색..."
                      value={localSearch}
                      onChange={(e) => setLocalSearch(e.target.value)}
                      className="pr-10"
                    />
                    <Button
                      type="submit"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 h-full"
                    >
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </form>

                {/* 정렬 */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="border border-input rounded-md px-3 py-2 text-sm bg-background"
                >
                  <option value="newest">최신순</option>
                  <option value="popular">인기순</option>
                  <option value="price_low">낮은 가격순</option>
                  <option value="price_high">높은 가격순</option>
                </select>

                {/* 모바일 필터 토글 */}
                <Button
                  variant="outline"
                  className="lg:hidden"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  필터
                </Button>

                {/* 필터 초기화 */}
                {(selectedCategory || localSearch) && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    <X className="h-4 w-4 mr-1" />
                    초기화
                  </Button>
                )}
              </div>

              {/* 모바일 필터 */}
              {showFilters && (
                <div className="lg:hidden bg-white rounded-lg p-4 mb-6">
                  <h2 className="font-semibold mb-4">카테고리</h2>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant={!selectedCategory ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedCategory(null)}
                    >
                      전체
                    </Button>
                    {categories.map((category) => (
                      <Button
                        key={category.id}
                        variant={selectedCategory === category.slug ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedCategory(category.slug)}
                      >
                        {category.name}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* 상품 개수 */}
              <p className="text-sm text-muted-foreground mb-4">
                총 {filteredProducts.length}개의 상품
              </p>

              {/* 상품 그리드 */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-white rounded-lg">
                  <p className="text-muted-foreground mb-4">검색 결과가 없습니다.</p>
                  <Button onClick={clearFilters}>전체 상품 보기</Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
