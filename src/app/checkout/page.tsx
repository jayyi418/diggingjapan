'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/contexts/CartContext';
import TossPaymentWidget from '@/components/payment/TossPaymentWidget';
import { ChevronLeft, CreditCard, Building, Smartphone } from 'lucide-react';

type PaymentMethod = 'card' | 'bank' | 'toss';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [couponApplied, setCouponApplied] = useState(false);
  const couponDiscount = 5000; // 쿠폰 할인 금액

  const [shippingInfo, setShippingInfo] = useState({
    name: '',
    phone: '',
    address: '',
    addressDetail: '',
    zipCode: '',
    memo: '',
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ko-KR').format(price);
  };

  const shippingFee = totalPrice >= 50000 ? 0 : 3000;
  const discountAmount = couponApplied ? couponDiscount : 0;
  const finalPrice = totalPrice + shippingFee - discountAmount;

  // 주문 ID 생성 (실제로는 서버에서 생성해야 함)
  const generateOrderId = () => {
    return `ORDER_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  const orderId = generateOrderId();
  const orderName = items.length === 0
    ? ''
    : items.length === 1
      ? items[0].product.name
      : `${items[0].product.name} 외 ${items.length - 1}건`;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setShippingInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!shippingInfo.name || !shippingInfo.phone || !shippingInfo.address) {
      alert('배송 정보를 모두 입력해주세요.');
      return;
    }

    setIsProcessing(true);

    // TODO: 실제 결제 로직 구현 (토스페이먼츠 연동)
    await new Promise((resolve) => setTimeout(resolve, 2000));

    alert('주문이 완료되었습니다! (Mock)');
    clearCart();
    setIsProcessing(false);
    router.push('/');
  };

  if (items.length === 0) {
    return (
      <>
        <Header />
        <main className="flex-1 bg-muted">
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-md mx-auto text-center">
              <h1 className="text-2xl font-bold mb-4">주문할 상품이 없습니다</h1>
              <p className="text-muted-foreground mb-8">
                장바구니에 상품을 담아주세요.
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
          {/* 뒤로가기 */}
          <Link
            href="/cart"
            className="inline-flex items-center text-muted-foreground hover:text-primary mb-6"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            장바구니로 돌아가기
          </Link>

          <h1 className="text-2xl md:text-3xl font-bold mb-8">주문/결제</h1>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* 주문 정보 입력 */}
              <div className="lg:col-span-2 space-y-6">
                {/* 배송 정보 */}
                <div className="bg-white rounded-lg p-6">
                  <h2 className="text-lg font-semibold mb-4">배송 정보</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        받는 분 <span className="text-red-500">*</span>
                      </label>
                      <Input
                        name="name"
                        placeholder="이름"
                        value={shippingInfo.name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        연락처 <span className="text-red-500">*</span>
                      </label>
                      <Input
                        name="phone"
                        placeholder="010-0000-0000"
                        value={shippingInfo.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-sm font-medium mb-2">
                      우편번호
                    </label>
                    <div className="flex gap-2">
                      <Input
                        name="zipCode"
                        placeholder="우편번호"
                        value={shippingInfo.zipCode}
                        onChange={handleInputChange}
                        className="max-w-[200px]"
                      />
                      <Button type="button" variant="outline">
                        주소 검색
                      </Button>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-sm font-medium mb-2">
                      주소 <span className="text-red-500">*</span>
                    </label>
                    <Input
                      name="address"
                      placeholder="주소"
                      value={shippingInfo.address}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="mt-4">
                    <label className="block text-sm font-medium mb-2">
                      상세 주소
                    </label>
                    <Input
                      name="addressDetail"
                      placeholder="상세 주소"
                      value={shippingInfo.addressDetail}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="mt-4">
                    <label className="block text-sm font-medium mb-2">
                      배송 메모
                    </label>
                    <select
                      name="memo"
                      value={shippingInfo.memo}
                      onChange={handleInputChange}
                      className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background"
                    >
                      <option value="">배송 메모를 선택하세요</option>
                      <option value="door">문 앞에 놓아주세요</option>
                      <option value="guard">경비실에 맡겨주세요</option>
                      <option value="call">배송 전 연락 부탁드립니다</option>
                      <option value="box">택배함에 넣어주세요</option>
                    </select>
                  </div>
                </div>

                {/* 주문 상품 */}
                <div className="bg-white rounded-lg p-6">
                  <h2 className="text-lg font-semibold mb-4">주문 상품</h2>
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div key={item.product.id} className="flex gap-4">
                        <div className="relative w-20 h-20 rounded-md overflow-hidden bg-muted flex-shrink-0">
                          <Image
                            src={item.product.images[0]?.url || '/placeholder.jpg'}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium line-clamp-1">
                            {item.product.name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            수량: {item.quantity}개
                          </p>
                          <p className="text-sm font-semibold text-primary">
                            {formatPrice(item.product.price * item.quantity)}원
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 결제 수단 */}
                <div className="bg-white rounded-lg p-6">
                  <h2 className="text-lg font-semibold mb-4">결제 수단</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-4 rounded-lg border-2 transition-colors ${
                        paymentMethod === 'card'
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <CreditCard className="h-6 w-6 mx-auto mb-2" />
                      <p className="text-sm font-medium">신용/체크카드</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('bank')}
                      className={`p-4 rounded-lg border-2 transition-colors ${
                        paymentMethod === 'bank'
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <Building className="h-6 w-6 mx-auto mb-2" />
                      <p className="text-sm font-medium">계좌이체</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('toss')}
                      className={`p-4 rounded-lg border-2 transition-colors ${
                        paymentMethod === 'toss'
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <Smartphone className="h-6 w-6 mx-auto mb-2" />
                      <p className="text-sm font-medium">토스페이</p>
                    </button>
                  </div>

                  {/* 토스페이먼츠 위젯 */}
                  {paymentMethod === 'toss' && (
                    <div className="mt-6 pt-6 border-t">
                      <TossPaymentWidget
                        amount={totalPrice + shippingFee}
                        orderId={orderId}
                        orderName={orderName}
                        customerEmail={shippingInfo.name ? `${shippingInfo.name}@example.com` : undefined}
                        customerName={shippingInfo.name}
                        customerMobilePhone={shippingInfo.phone}
                        discountAmount={couponApplied ? couponDiscount : 0}
                        onSuccess={() => {
                          clearCart();
                          router.push('/payment/success');
                        }}
                        onError={(error) => {
                          console.error('결제 오류:', error);
                          alert('결제 중 오류가 발생했습니다.');
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* 결제 요약 */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg p-6 sticky top-32">
                  <h2 className="text-lg font-semibold mb-4">결제 금액</h2>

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
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>할인 금액</span>
                        <span>-{formatPrice(discountAmount)}원</span>
                      </div>
                    )}
                  </div>

                  <Separator className="my-4" />

                  {/* 쿠폰 적용 */}
                  <div className="mb-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={couponApplied}
                        onChange={(e) => setCouponApplied(e.target.checked)}
                        className="rounded"
                      />
                      <span className="text-sm">
                        {formatPrice(couponDiscount)}원 쿠폰 적용
                      </span>
                    </label>
                  </div>

                  <div className="flex justify-between items-center mb-6">
                    <span className="font-semibold">총 결제 금액</span>
                    <span className="text-xl font-bold text-primary">
                      {formatPrice(finalPrice)}원
                    </span>
                  </div>

                  {/* 약관 동의 */}
                  <label className="flex items-start gap-2 mb-6 cursor-pointer">
                    <input
                      type="checkbox"
                      className="mt-1 rounded"
                      required
                    />
                    <span className="text-sm text-muted-foreground">
                      주문 내용을 확인하였으며, 결제에 동의합니다.
                    </span>
                  </label>

                  {paymentMethod !== 'toss' && (
                    <Button
                      type="submit"
                      className="w-full"
                      size="lg"
                      disabled={isProcessing}
                    >
                      {isProcessing
                        ? '결제 처리 중...'
                        : `${formatPrice(finalPrice)}원 결제하기`}
                    </Button>
                  )}
                  {paymentMethod === 'toss' && (
                    <div className="text-sm text-muted-foreground text-center py-4">
                      아래 결제 위젯에서 결제를 진행해주세요
                    </div>
                  )}

                  {/* 토스페이먼츠 로고 */}
                  <div className="mt-4 text-center">
                    <p className="text-xs text-muted-foreground">
                      결제는 토스페이먼츠를 통해 안전하게 처리됩니다
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </>
  );
}
