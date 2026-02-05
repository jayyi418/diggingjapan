'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { XCircle } from 'lucide-react';

export default function PaymentFailPage() {
  const searchParams = useSearchParams();
  const [errorInfo, setErrorInfo] = useState<{
    code?: string;
    message?: string;
    orderId?: string;
  }>({});

  useEffect(() => {
    // URL 파라미터에서 에러 정보 가져오기
    const code = searchParams.get('code');
    const message = searchParams.get('message');
    const orderId = searchParams.get('orderId');

    if (code || message) {
      setErrorInfo({
        code: code || undefined,
        message: message || undefined,
        orderId: orderId || undefined,
      });
    }
  }, [searchParams]);

  const getErrorMessage = () => {
    if (errorInfo.message) {
      return errorInfo.message;
    }
    if (errorInfo.code) {
      return `오류 코드: ${errorInfo.code}`;
    }
    return '결제 처리 중 오류가 발생했습니다.';
  };

  return (
    <>
      <Header />
      <main className="flex-1 bg-muted">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg p-8 text-center shadow-sm">
              {/* 실패 아이콘 */}
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center">
                  <XCircle className="w-12 h-12 text-red-600" />
                </div>
              </div>

              {/* 실패 메시지 */}
              <h1 className="text-3xl font-bold mb-4 text-gray-900">
                결제에 실패했습니다
              </h1>
              <p className="text-gray-600 mb-8">
                {getErrorMessage()}
              </p>

              {/* 에러 정보 */}
              {(errorInfo.code || errorInfo.orderId) && (
                <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
                  <h2 className="text-lg font-semibold mb-4">에러 정보</h2>
                  <div className="space-y-3">
                    {errorInfo.code && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">에러 코드</span>
                        <span className="font-medium">{errorInfo.code}</span>
                      </div>
                    )}
                    {errorInfo.orderId && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">주문번호</span>
                        <span className="font-medium">{errorInfo.orderId}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 안내 메시지 */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8 text-left">
                <p className="text-sm text-yellow-800">
                  • 결제가 완료되지 않았습니다.<br />
                  • 카드 한도 초과, 잔액 부족, 네트워크 오류 등의 이유로 결제가 실패할 수 있습니다.<br />
                  • 문제가 지속되면 고객센터로 문의해주세요.
                </p>
              </div>

              {/* 버튼 */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/checkout">
                  <Button size="lg" className="w-full sm:w-auto">
                    다시 시도하기
                  </Button>
                </Link>
                <Link href="/cart">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    장바구니로 돌아가기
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
