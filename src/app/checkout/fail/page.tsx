'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { XCircle } from 'lucide-react';

function PaymentFailContent() {
  const searchParams = useSearchParams();

  const errorCode = searchParams.get('code');
  const errorMessage = searchParams.get('message');

  return (
    <div className="max-w-md mx-auto text-center">
      <div className="mb-6">
        <XCircle className="h-16 w-16 text-red-500 mx-auto" />
      </div>
      <h1 className="text-2xl font-bold mb-4">결제에 실패했습니다</h1>
      <p className="text-muted-foreground mb-8">
        결제 처리 중 문제가 발생했습니다. 다시 시도해 주세요.
      </p>

      {(errorCode || errorMessage) && (
        <div className="bg-white rounded-lg p-6 mb-8 text-left">
          <h2 className="font-semibold mb-4 text-center">오류 정보</h2>
          <div className="space-y-3 text-sm">
            {errorCode && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">오류 코드</span>
                <span className="font-medium">{errorCode}</span>
              </div>
            )}
            {errorMessage && (
              <div>
                <span className="text-muted-foreground">오류 메시지</span>
                <p className="mt-1 text-red-600">{errorMessage}</p>
              </div>
            )}
          </div>
        </div>
      )}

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

export default function PaymentFailPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-muted">
        <div className="container mx-auto px-4 py-16">
          <Suspense
            fallback={
              <div className="max-w-md mx-auto text-center">
                <p className="text-muted-foreground">정보를 불러오는 중...</p>
              </div>
            }
          >
            <PaymentFailContent />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
