'use client';

import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/contexts/CartContext';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ko-KR').format(price);
  };

  const shippingFee = totalPrice >= 50000 ? 0 : 3000;
  const finalPrice = totalPrice + shippingFee;

  if (items.length === 0) {
    return (
      <>
        <Header />
        <main className="flex-1 bg-muted">
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-md mx-auto text-center">
              <ShoppingBag className="h-24 w-24 mx-auto text-muted-foreground mb-6" />
              <h1 className="text-2xl font-bold mb-4">장바구니가 비어있습니다</h1>
              <p className="text-muted-foreground mb-8">
                마음에 드는 상품을 장바구니에 담아보세요!
              </p>
              <Link href="/products">
                <Button size="lg">쇼핑하러 가기</Button>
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
          <h1 className="text-2xl md:text-3xl font-bold mb-8">장바구니</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 장바구니 아이템 목록 */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-white rounded-lg p-4 md:p-6 flex gap-4"
                >
                  {/* 상품 이미지 */}
                  <Link href={`/products/${item.product.slug}`} className="flex-shrink-0">
                    <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-md overflow-hidden bg-muted">
                      <Image
                        src={item.product.images[0]?.url || '/placeholder.jpg'}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="128px"
                      />
                    </div>
                  </Link>

                  {/* 상품 정보 */}
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="font-medium hover:text-primary line-clamp-2"
                    >
                      {item.product.name}
                    </Link>

                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-lg font-bold text-primary">
                        {formatPrice(item.product.price)}원
                      </span>
                      {item.product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          {formatPrice(item.product.originalPrice)}원
                        </span>
                      )}
                    </div>

                    {/* 수량 조절 */}
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center border border-input rounded-md">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-10 text-center text-sm">
                          {item.quantity}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          disabled={item.quantity >= item.product.stock}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>

                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-destructive"
                        onClick={() => removeFromCart(item.product.id)}
                      >
                        <Trash2 className="h-5 w-5" />
                      </Button>
                    </div>

                    {/* 소계 */}
                    <p className="mt-2 text-sm text-muted-foreground">
                      소계: {formatPrice(item.product.price * item.quantity)}원
                    </p>
                  </div>
                </div>
              ))}

              {/* 전체 삭제 버튼 */}
              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  className="text-muted-foreground"
                  onClick={clearCart}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  전체 삭제
                </Button>
              </div>
            </div>

            {/* 주문 요약 */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg p-6 sticky top-32">
                <h2 className="text-lg font-semibold mb-4">주문 요약</h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">상품 금액</span>
                    <span>{formatPrice(totalPrice)}원</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">배송비</span>
                    <span>
                      {shippingFee === 0 ? (
                        <span className="text-green-600">무료</span>
                      ) : (
                        `${formatPrice(shippingFee)}원`
                      )}
                    </span>
                  </div>
                  {totalPrice < 50000 && (
                    <p className="text-xs text-muted-foreground">
                      {formatPrice(50000 - totalPrice)}원 더 구매하면 무료배송!
                    </p>
                  )}
                </div>

                <Separator className="my-4" />

                <div className="flex justify-between items-center mb-6">
                  <span className="font-semibold">총 결제 금액</span>
                  <span className="text-xl font-bold text-primary">
                    {formatPrice(finalPrice)}원
                  </span>
                </div>

                <Link href="/checkout">
                  <Button className="w-full" size="lg">
                    주문하기
                  </Button>
                </Link>

                <Link href="/products" className="block mt-4">
                  <Button variant="outline" className="w-full">
                    계속 쇼핑하기
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
