'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/types';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';

interface ProductCardProps {
  product: Product;
  showRank?: number;
}

export default function ProductCard({ product, showRank }: ProductCardProps) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const primaryImage = product.images.find(img => img.isPrimary) || product.images[0];
  const discountPercent = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;
  const inWishlist = isInWishlist(product.id);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ko-KR').format(price);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative bg-white rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow">
        {/* 이미지 영역 */}
        <div className="relative aspect-square overflow-hidden bg-muted">
          {primaryImage && (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          )}

          {/* 랭킹 배지 */}
          {showRank && (
            <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center">
              {showRank}
            </div>
          )}

          {/* 할인 배지 */}
          {discountPercent > 0 && (
            <Badge className="absolute top-2 right-2 bg-red-500 hover:bg-red-500">
              {discountPercent}% OFF
            </Badge>
          )}

          {/* 호버 시 버튼들 */}
          <div className="absolute bottom-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="secondary"
              size="icon"
              className={`w-9 h-9 rounded-full shadow-md ${inWishlist ? 'text-red-500' : ''}`}
              onClick={handleToggleWishlist}
            >
              <Heart className={`h-4 w-4 ${inWishlist ? 'fill-red-500' : ''}`} />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="w-9 h-9 rounded-full shadow-md"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* 상품 정보 */}
        <div className="p-4">
          <h3 className="text-sm font-medium text-foreground line-clamp-2 mb-2 min-h-[40px]">
            {product.name}
          </h3>

          {/* 가격 */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg font-bold text-primary">
              {formatPrice(product.price)}원
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}원
              </span>
            )}
          </div>

          {/*<div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm text-muted-foreground">
              {product.rating.toFixed(1)}
            </span>
          </div>*/}
        </div>
      </div>
    </Link>
  );
}
