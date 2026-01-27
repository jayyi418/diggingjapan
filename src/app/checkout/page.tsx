'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/contexts/CartContext';
import { ChevronLeft, CreditCard, Building2, Wallet } from 'lucide-react';
import { loadTossPayments } from '@tosspayments/tosspayments-sdk';

// 토스페이먼츠 클라이언트 키
const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || 'test_gck_docs_Ovk5rk1EwkEbP0W43n07xlzm';

type PaymentMethodType = 'CARD' | 'TRANSFER' | 'VIRTUAL_ACCOUNT';

export default function CheckoutPage() {
  const { items, totalPrice } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [ready, setReady] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType>('CARD');
  const tossPaymentsRef = useRef<Awaited<ReturnType<typeof loadTossPayments>> | null>(null);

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
  const finalPrice = totalPrice + shippingFee;

  // 토스페이먼츠 초기화
  useEffect(() => {
    if (items.length === 0) return;

    async function initTossPayments() {
      try {
        const tossPayments = await loadTossPayments(clientKey);
        tossPaymentsRef.current = tossPayments;
        setReady(true);
      } catch (error) {
        console.error('토스페이먼츠 초기화 실패:', error);
      }
    }

    initTossPayments();
  }, [items.length]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setShippingInfo((prev) => ({ ...prev, [name]: value }));
  };

  // 랜덤 주문 ID 생성
  const generateOrderId = () => {
    return `ORDER_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
  };

  // 전화번호 유효성 검사
  const isValidPhone = (phone: string) => {
    const phoneNumber = phone.replace(/[^0-9]/g, '');
    return /^01[0-9]{8,9}$/.test(phoneNumber);
  };

  // 결제 요청
  const handlePayment = async () => {
    if (!shippingInfo.name) {
      alert('받는 분 이름을 입력해주세요.');
      return;
    }
    if (!shippingInfo.phone) {
      alert('연락처를 입력해주세요.');
      return;
    }
    if (!isValidPhone(shippingInfo.phone)) {
      alert('올바른 전화번호 형식이 아닙니다. (예: 010-1234-5678)');
      return;
    }
    if (!shippingInfo.address) {
      alert('주소를 입력해주세요.');
      return;
    }

    if (!tossPaymentsRef.current) {
      alert('결제 모듈이 준비되지 않았습니다. 잠시 후 다시 시도해주세요.');
      return;
    }

    setIsProcessing(true);

    try {
      // 주문 상품명 생성
      const orderName = items.length > 1
        ? `${items[0].product.name} 외 ${items.length - 1}건`
        : items[0].product.name;

      // 결제창 직접 호출
      const payment = tossPaymentsRef.current.payment({ customerKey: 'ANONYMOUS' });

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await payment.requestPayment({
        method: selectedMethod,
        amount: {
          currency: 'KRW',
          value: finalPrice,
        },
        orderId: generateOrderId(),
        orderName: orderName,
        successUrl: `${window.location.origin}/checkout/success`,
        failUrl: `${window.location.origin}/checkout/fail`,
        customerName: shippingInfo.name,
        customerMobilePhone: shippingInfo.phone.replace(/-/g, ''),
      } as any);
    } catch (error) {
      console.error('결제 요청 실패:', error);
      setIsProcessing(false);
    }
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

              {/* 결제 수단 선택 */}
              <div className="bg-white rounded-lg p-6">
                <h2 className="text-lg font-semibold mb-4">결제 수단</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedMethod('CARD')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      selectedMethod === 'CARD'
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <CreditCard className="h-6 w-6 mx-auto mb-2" />
                    <p className="text-sm font-medium">신용/체크카드</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedMethod('TRANSFER')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      selectedMethod === 'TRANSFER'
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <Building2 className="h-6 w-6 mx-auto mb-2" />
                    <p className="text-sm font-medium">계좌이체</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedMethod('VIRTUAL_ACCOUNT')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      selectedMethod === 'VIRTUAL_ACCOUNT'
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <Wallet className="h-6 w-6 mx-auto mb-2" />
                    <p className="text-sm font-medium">가상계좌</p>
                  </button>
                </div>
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
                </div>

                <Separator className="my-4" />

                <div className="flex justify-between items-center mb-6">
                  <span className="font-semibold">총 결제 금액</span>
                  <span className="text-xl font-bold text-primary">
                    {formatPrice(finalPrice)}원
                  </span>
                </div>

                <Button
                  type="button"
                  className="w-full"
                  size="lg"
                  disabled={isProcessing || !ready}
                  onClick={handlePayment}
                >
                  {isProcessing
                    ? '결제 처리 중...'
                    : !ready
                    ? '결제 준비 중...'
                    : `${formatPrice(finalPrice)}원 결제하기`}
                </Button>

                {/* 토스페이먼츠 로고 */}
                <div className="mt-4 text-center">
                  <p className="text-xs text-muted-foreground">
                    결제는 토스페이먼츠를 통해 안전하게 처리됩니다
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
