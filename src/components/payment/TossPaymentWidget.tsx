'use client';

import { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    TossPayments: any;
  }
}

interface TossPaymentWidgetProps {
  amount: number;
  orderId: string;
  orderName: string;
  customerKey?: string;
  customerEmail?: string;
  customerName?: string;
  customerMobilePhone?: string;
  onSuccess?: () => void;
  onError?: (error: any) => void;
  discountAmount?: number;
}

export default function TossPaymentWidget({
  amount,
  orderId,
  orderName,
  customerKey,
  customerEmail,
  customerName,
  customerMobilePhone,
  onSuccess,
  onError,
  discountAmount = 0,
}: TossPaymentWidgetProps) {
  const [isReady, setIsReady] = useState(false);
  const widgetsRef = useRef<any>(null);
  const paymentMethodRef = useRef<HTMLDivElement>(null);
  const agreementRef = useRef<HTMLDivElement>(null);
  const isInitializingRef = useRef(false);

  // 클라이언트 키
  // 프로덕션에서는 .env.local 파일에 NEXT_PUBLIC_TOSS_CLIENT_KEY를 설정하세요
  // 빌드 타임에 주입되므로 개발 서버 재시작이 필요합니다
  const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || 'test_gck_Z61JOxRQVEzDAyd4qdLmrW0X9bAq';
  const defaultCustomerKey = customerKey || 'LphVt2PWVXuLivbOgqbFT';

  useEffect(() => {
    let checkInterval: NodeJS.Timeout | null = null;
    let timeoutId: NodeJS.Timeout | null = null;

    const initializeWidgets = async () => {
      if (typeof window === 'undefined' || !window.TossPayments) {
        return;
      }

      // DOM 요소가 마운트되었는지 확인
      const paymentMethodEl = document.getElementById('payment-method');
      const agreementEl = document.getElementById('agreement');
      
      if (!paymentMethodEl || !agreementEl) {
        console.warn('결제 위젯 DOM 요소가 아직 준비되지 않았습니다.');
        return;
      }

      // 이미 초기화 중이면 중복 실행 방지
      if (isInitializingRef.current) {
        return;
      }

      // 이미 초기화되어 있고 위젯이 있으면 스킵
      if (widgetsRef.current && isReady) {
        return;
      }

      isInitializingRef.current = true;

      try {
        const tossPayments = window.TossPayments(clientKey);
        const widgets = tossPayments.widgets({
          customerKey: defaultCustomerKey,
        });

        // 결제 금액 설정 (할인 금액은 이미 계산된 amount에 반영됨)
        await widgets.setAmount({
          currency: 'KRW',
          value: amount - discountAmount,
        });

        // UI 렌더링
        await Promise.all([
          widgets.renderPaymentMethods({
            selector: '#payment-method',
            variantKey: 'DEFAULT',
          }),
          widgets.renderAgreement({
            selector: '#agreement',
            variantKey: 'AGREEMENT',
          }),
        ]);

        widgetsRef.current = widgets;
        setIsReady(true);
        isInitializingRef.current = false;
      } catch (error) {
        console.error('토스페이먼츠 위젯 초기화 실패:', error);
        isInitializingRef.current = false;
        if (onError) {
          onError(error);
        }
      }
    };

    // 스크립트가 로드될 때까지 대기
    if (typeof window !== 'undefined' && window.TossPayments) {
      initializeWidgets();
    } else {
      checkInterval = setInterval(() => {
        if (typeof window !== 'undefined' && window.TossPayments) {
          if (checkInterval) {
            clearInterval(checkInterval);
            checkInterval = null;
          }
          initializeWidgets();
        }
      }, 100);

      // 최대 10초 대기
      timeoutId = setTimeout(() => {
        if (checkInterval) {
          clearInterval(checkInterval);
          checkInterval = null;
        }
        if (!isReady) {
          console.error('토스페이먼츠 스크립트 로드 실패');
        }
      }, 10000);
    }

    return () => {
      if (checkInterval) {
        clearInterval(checkInterval);
      }
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [amount, discountAmount, clientKey, defaultCustomerKey, onError]);

  // discountAmount가 변경되면 위젯 금액 업데이트
  useEffect(() => {
    if (widgetsRef.current && isReady) {
      widgetsRef.current.setAmount({
        currency: 'KRW',
        value: amount - discountAmount,
      }).catch((error: any) => {
        console.error('결제 금액 업데이트 실패:', error);
      });
    }
  }, [discountAmount, amount, isReady]);

  const requestPayment = async () => {
    if (!widgetsRef.current) {
      alert('결제 위젯이 아직 준비되지 않았습니다.');
      return;
    }

    try {
      await widgetsRef.current.requestPayment({
        orderId,
        orderName,
        successUrl: `${window.location.origin}/payment/success`,
        failUrl: `${window.location.origin}/payment/fail`,
        customerEmail: customerEmail || 'customer@example.com',
        customerName: customerName || '고객',
        customerMobilePhone: customerMobilePhone || '01012341234',
      });
    } catch (error) {
      console.error('결제 요청 실패:', error);
      if (onError) {
        onError(error);
      } else {
        alert('결제 요청 중 오류가 발생했습니다.');
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* 결제 UI */}
      <div id="payment-method" ref={paymentMethodRef} />

      {/* 이용약관 UI */}
      <div id="agreement" ref={agreementRef} />

      {/* 결제하기 버튼 */}
      <button
        onClick={requestPayment}
        disabled={!isReady}
        className="w-full mt-6 py-3 px-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isReady ? '결제하기' : '결제 위젯 로딩 중...'}
      </button>
    </div>
  );
}
