'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { CheckCircle, Loader2 } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const { clearCart } = useCart();
  const [isConfirming, setIsConfirming] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [paymentInfo, setPaymentInfo] = useState<{
    orderId: string | null;
    amount: string | null;
    paymentKey: string | null;
  }>({
    orderId: null,
    amount: null,
    paymentKey: null,
  });

  useEffect(() => {
    const orderId = searchParams.get('orderId');
    const amount = searchParams.get('amount');
    const paymentKey = searchParams.get('paymentKey');

    setPaymentInfo({ orderId, amount, paymentKey });

    // 결제 승인 요청
    async function confirmPayment() {
      if (!orderId || !amount || !paymentKey) {
        setError('결제 정보가 올바르지 않습니다.');
        setIsConfirming(false);
        return;
      }

      try {
        const response = await fetch('/api/payments/confirm', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            orderId,
            amount: Number(amount),
            paymentKey,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          // 결제 실패
          setError(data.message || '결제 승인에 실패했습니다.');
          setIsConfirming(false);
          return;
        }

        // 결제 성공
        setIsConfirming(false);
        clearCart();
      } catch (err) {
        console.error('결제 승인 오류:', err);
        setError('결제 승인 처리 중 오류가 발생했습니다.');
        setIsConfirming(false);
      }
    }

    confirmPayment();
  }, [searchParams, clearCart]);

  const formatPrice = (price: string | null) => {
    if (!price) return '0';
    return new Intl.NumberFormat('ko-KR').format(Number(price));
  };

  // 결제 승인 중
  if (isConfirming) {
    return (
      <div className="max-w-md mx-auto text-center">
        <div className="mb-6">
          <Loader2 className="h-16 w-16 text-primary mx-auto animate-spin" />
        </div>
        <h1 className="text-2xl font-bold mb-4">결제 승인 중...</h1>
        <p className="text-muted-foreground">
          잠시만 기다려주세요.
        </p>
      </div>
    );
  }

  // 결제 실패
  if (error) {
    return (
      <div className="max-w-md mx-auto text-center">
        <div className="mb-6">
          <div className="h-16 w-16 rounded-full bg-red-100 flex items-center justify-center mx-auto">
            <span className="text-red-500 text-3xl">!</span>
          </div>
        </div>
        <h1 className="text-2xl font-bold mb-4">결제에 실패했습니다</h1>
        <p className="text-muted-foreground mb-8">
          {error}
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/cart" className="flex-1">
            <Button variant="outline" className="w-full">
              장바구니로 가기
            </Button>
          </Link>
          <Link href="/checkout" className="flex-1">
            <Button className="w-full">다시 결제하기</Button>
          </Link>
        </div>
      </div>
    );
  }

  // 결제 성공
  return (
    <div className="max-w-md mx-auto text-center">
      <div className="mb-6">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
      </div>
      <h1 className="text-2xl font-bold mb-4">결제가 완료되었습니다</h1>
      <p className="text-muted-foreground mb-8">
        주문해 주셔서 감사합니다. 빠른 시일 내에 배송해 드리겠습니다.
      </p>

      <div className="bg-white rounded-lg p-6 mb-8 text-left">
        <h2 className="font-semibold mb-4 text-center">결제 정보</h2>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">주문번호</span>
            <span className="font-medium">{paymentInfo.orderId || '-'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">결제금액</span>
            <span className="font-medium text-primary">
              {formatPrice(paymentInfo.amount)}원
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link href="/" className="flex-1">
          <Button variant="outline" className="w-full">
            홈으로 가기
          </Button>
        </Link>
        <Link href="/products" className="flex-1">
          <Button className="w-full">쇼핑 계속하기</Button>
        </Link>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-muted">
        <div className="container mx-auto px-4 py-16">
          <Suspense
            fallback={
              <div className="max-w-md mx-auto text-center">
                <Loader2 className="h-16 w-16 text-primary mx-auto animate-spin" />
                <p className="text-muted-foreground mt-4">결제 정보를 불러오는 중...</p>
              </div>
            }
          >
            <PaymentSuccessContent />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
