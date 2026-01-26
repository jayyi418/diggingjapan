'use client';

import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/product/ProductCard';
import { Button } from '@/components/ui/button';
import { useWishlist } from '@/contexts/WishlistContext';
import { Heart } from 'lucide-react';

export default function WishlistPage() {
  const { items, clearWishlist } = useWishlist();

  if (items.length === 0) {
    return (
      <>
        <Header />
        <main className="flex-1 bg-muted">
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-md mx-auto text-center">
              <Heart className="h-24 w-24 mx-auto text-muted-foreground mb-6" />
              <h1 className="text-2xl font-bold mb-4">위시리스트가 비어있습니다</h1>
              <p className="text-muted-foreground mb-8">
                마음에 드는 상품을 위시리스트에 담아보세요!
              </p>
              <Link href="/products">
                <Button size="lg">상품 보러가기</Button>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="flex-1 bg-muted">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">위시리스트</h1>
              <p className="text-muted-foreground mt-1">
                {items.length}개의 상품
              </p>
            </div>
            <Button
              variant="ghost"
              className="text-muted-foreground"
              onClick={clearWishlist}
            >
              전체 삭제
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
