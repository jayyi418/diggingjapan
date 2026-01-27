'use client';

import { use, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useRouter } from 'next/navigation';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/product/ProductCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  getProductsBySlug,
  getProductsByCategory,
  categories,
} from '@/data/mock';
import {
  Heart,
  ShoppingCart,
  Star,
  Minus,
  Plus,
  Truck,
  Shield,
  RotateCcw,
  ChevronRight,
} from 'lucide-react';

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = getProductsBySlug(slug);

  if (!product) {
    notFound();
  }

  const router = useRouter();
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const relatedProducts = getProductsByCategory(product.categoryId)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);
  const category = categories.find((c) => c.id === product.categoryId);

  const discountPercent = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ko-KR').format(price);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert(`장바구니에 ${quantity}개 추가되었습니다!`);
  };

  const handleAddToWishlist = () => {
    if (isInWishlist(product.id)) {
      alert('이미 위시리스트에 있는 상품입니다.');
      return;
    }
    addToWishlist(product);
    alert('위시리스트에 추가되었습니다!');
  };

  const handleBuyNow = () => {
    // 장바구니에 추가하고 바로 결제 페이지로 이동
    addToCart(product, quantity);
    router.push('/checkout');
  };

  return (
    <>
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* 브레드크럼 */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <Link href="/" className="hover:text-primary">
              홈
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/products" className="hover:text-primary">
              전체 상품
            </Link>
            {category && (
              <>
                <ChevronRight className="h-4 w-4" />
                <Link
                  href={`/products?category=${category.slug}`}
                  className="hover:text-primary"
                >
                  {category.name}
                </Link>
              </>
            )}
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">{product.name}</span>
          </nav>

          {/* 상품 정보 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* 이미지 갤러리 */}
            <div className="space-y-4">
              <div className="relative aspect-square bg-muted rounded-lg overflow-hidden">
                <Image
                  src={product.images[selectedImage]?.url || '/placeholder.jpg'}
                  alt={product.images[selectedImage]?.alt || product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
                {discountPercent > 0 && (
                  <Badge className="absolute top-4 left-4 bg-red-500 hover:bg-red-500 text-lg px-3 py-1">
                    {discountPercent}% OFF
                  </Badge>
                )}
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto">
                  {product.images.map((image, index) => (
                    <button
                      key={image.id}
                      onClick={() => setSelectedImage(index)}
                      className={`relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden border-2 transition-colors ${
                        selectedImage === index
                          ? 'border-primary'
                          : 'border-transparent'
                      }`}
                    >
                      <Image
                        src={image.url}
                        alt={image.alt}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 상품 정보 */}
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold mb-4">
                  {product.name}
                </h1>

                {/* 가격 */}
                <div className="space-y-1">
                  {product.originalPrice && (
                    <p className="text-lg text-muted-foreground line-through">
                      {formatPrice(product.originalPrice)}원
                    </p>
                  )}
                  <p className="text-3xl font-bold text-primary">
                    {formatPrice(product.price)}원
                  </p>
                </div>
              </div>

              <Separator />

              {/* 상품 설명 */}
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              <Separator />

              {/* 수량 선택 */}
              <div className="flex items-center gap-4">
                <span className="font-medium">수량</span>
                <div className="flex items-center border border-input rounded-md">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() =>
                      setQuantity(Math.min(product.stock, quantity + 1))
                    }
                    disabled={quantity >= product.stock}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <span className="text-sm text-muted-foreground">
                  재고 {product.stock}개
                </span>
              </div>

              {/* 총 금액 */}
              <div className="bg-muted rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">총 상품 금액</span>
                  <span className="text-2xl font-bold text-primary">
                    {formatPrice(product.price * quantity)}원
                  </span>
                </div>
              </div>

              {/* 액션 버튼 */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="lg"
                  className="flex-1"
                  onClick={handleAddToWishlist}
                >
                  <Heart className="h-5 w-5 mr-2" />
                  위시리스트
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="flex-1"
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  장바구니
                </Button>
              </div>
              <Button
                size="lg"
                className="w-full"
                onClick={handleBuyNow}
              >
                바로 구매하기
              </Button>

              {/* 배송 정보 */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center">
                  <Truck className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-xs text-muted-foreground">빠른 배송</p>
                </div>
                <div className="text-center">
                  <Shield className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-xs text-muted-foreground">정품 보장</p>
                </div>
                <div className="text-center">
                  <RotateCcw className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-xs text-muted-foreground">교환/반품</p>
                </div>
              </div>
            </div>
          </div>

          {/* 관련 상품 */}
          {relatedProducts.length > 0 && (
            <section>
              <h2 className="text-xl font-bold mb-6">관련 상품</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {relatedProducts.map((relatedProduct) => (
                  <ProductCard key={relatedProduct.id} product={relatedProduct} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
