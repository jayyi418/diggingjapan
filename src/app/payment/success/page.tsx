'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Loader2 } from 'lucide-react';

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [paymentInfo, setPaymentInfo] = useState<{
    orderId?: string;
    paymentKey?: string;
    amount?: number;
    orderName?: string;
  }>({});
  const [isConfirming, setIsConfirming] = useState(true);
  const [confirmError, setConfirmError] = useState<string | null>(null);

  useEffect(() => {
    // URL 파라미터에서 결제 정보 가져오기
    const orderId = searchParams.get('orderId');
    const paymentKey = searchParams.get('paymentKey');
    const amount = searchParams.get('amount');
    const orderName = searchParams.get('orderName');

    if (orderId && paymentKey && amount) {
      setPaymentInfo({
        orderId,
        paymentKey,
        amount: parseInt(amount),
        orderName: orderName || undefined,
      });

      // 결제 확인 API 호출
      confirmPayment(paymentKey, orderId, parseInt(amount));
    } else {
      setIsConfirming(false);
      setConfirmError('결제 정보가 올바르지 않습니다.');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const confirmPayment = async (paymentKey: string, orderId: string, amount: number) => {
    try {
      const response = await fetch('/api/confirm', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          paymentKey,
          orderId,
          amount: amount.toString(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        // 결제 확인 실패
        setConfirmError(data.message || '결제 확인에 실패했습니다.');
        setIsConfirming(false);
        // 실패 페이지로 리다이렉트
        router.push(`/payment/fail?message=${encodeURIComponent(data.message || '결제 확인 실패')}&code=${encodeURIComponent(data.code || 'CONFIRM_FAILED')}&orderId=${orderId}`);
        return;
      }

      // 결제 확인 성공
      setIsConfirming(false);
      // 결제 정보 업데이트 (서버 응답 데이터 사용 가능)
      if (data.orderName) {
        setPaymentInfo((prev) => ({ ...prev, orderName: data.orderName }));
      }
    } catch (error: any) {
      console.error('결제 확인 오류:', error);
      setConfirmError(error.message || '결제 확인 중 오류가 발생했습니다.');
      setIsConfirming(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ko-KR').format(price);
  };

  if (isConfirming) {
    return (
      <>
        <Header />
        <main className="flex-1 bg-muted">
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-lg p-8 text-center shadow-sm">
                <div className="flex justify-center mb-6">
                  <Loader2 className="w-12 h-12 text-primary animate-spin" />
                </div>
                <h1 className="text-2xl font-bold mb-4 text-gray-900">
                  결제 확인 중...
                </h1>
                <p className="text-gray-600">
                  잠시만 기다려주세요.
                </p>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (confirmError) {
    return (
      <>
        <Header />
        <main className="flex-1 bg-muted">
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-lg p-8 text-center shadow-sm">
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center">
                    <CheckCircle2 className="w-12 h-12 text-red-600" />
                  </div>
                </div>
                <h1 className="text-2xl font-bold mb-4 text-gray-900">
                  결제 확인 실패
                </h1>
                <p className="text-gray-600 mb-8">{confirmError}</p>
                <Link href="/checkout">
                  <Button size="lg">다시 시도하기</Button>
                </Link>
              </div>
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
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg p-8 text-center shadow-sm">
              {/* 성공 아이콘 */}
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="w-12 h-12 text-green-600" />
                </div>
              </div>

              {/* 성공 메시지 */}
              <h1 className="text-3xl font-bold mb-4 text-gray-900">
                결제가 완료되었습니다
              </h1>
              <p className="text-gray-600 mb-8">
                주문이 정상적으로 처리되었습니다.
              </p>

              {/* 결제 정보 */}
              {paymentInfo.orderId && (
                <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
                  <h2 className="text-lg font-semibold mb-4">결제 정보</h2>
                  <div className="space-y-3">
                    {paymentInfo.orderId && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">주문번호</span>
                        <span className="font-medium">{paymentInfo.orderId}</span>
                      </div>
                    )}
                    {paymentInfo.orderName && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">주문명</span>
                        <span className="font-medium">{paymentInfo.orderName}</span>
                      </div>
                    )}
                    {paymentInfo.amount && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">결제 금액</span>
                        <span className="font-bold text-primary">
                          {formatPrice(paymentInfo.amount)}원
                        </span>
                      </div>
                    )}
                    {paymentInfo.paymentKey && (
                      <div className="flex flex-col gap-1">
                        <span className="text-gray-600">결제키</span>
                        <span className="font-mono text-xs break-all text-left">
                          {paymentInfo.paymentKey}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 안내 메시지 */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8 text-left">
                <p className="text-sm text-blue-800">
                  • 주문 확인 이메일이 발송되었습니다.<br />
                  • 주문 내역은 마이페이지에서 확인하실 수 있습니다.<br />
                  • 배송은 영업일 기준 3-5일 소요됩니다.
                </p>
              </div>

              {/* 버튼 */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    쇼핑 계속하기
                  </Button>
                </Link>
                <Link href="/products">
                  <Button size="lg" className="w-full sm:w-auto">
                    주문 내역 보기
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
