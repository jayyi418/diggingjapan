import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { paymentKey, orderId, amount } = body;

    // 필수 파라미터 검증
    if (!paymentKey || !orderId || !amount) {
      return NextResponse.json(
        { message: '필수 파라미터가 누락되었습니다.', code: 'INVALID_REQUEST' },
        { status: 400 }
      );
    }

    // amount를 숫자로 변환
    const amountNumber = typeof amount === 'string' ? parseInt(amount, 10) : amount;
    if (isNaN(amountNumber)) {
      return NextResponse.json(
        { message: '결제 금액이 올바르지 않습니다.', code: 'INVALID_AMOUNT' },
        { status: 400 }
      );
    }

    // 시크릿 키는 환경 변수에서 가져오기
    const secretKey = process.env.TOSS_SECRET_KEY || 'test_gsk_P9BRQmyarYlepmwejj12VJ07KzLN';
    const encodedSecretKey = Buffer.from(`${secretKey}:`).toString('base64');

    // 토스페이먼츠 결제 확인 API 호출
    const response = await fetch('https://api.tosspayments.com/v1/payments/confirm', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${encodedSecretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        paymentKey,
        orderId,
        amount: amountNumber,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      // 결제 실패
      return NextResponse.json(
        {
          message: data.message || '결제 확인에 실패했습니다.',
          code: data.code || 'PAYMENT_CONFIRM_FAILED',
        },
        { status: response.status }
      );
    }

    // 결제 성공
    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error('결제 확인 오류:', error);
    return NextResponse.json(
      {
        message: error.message || '서버 오류가 발생했습니다.',
        code: 'SERVER_ERROR',
      },
      { status: 500 }
    );
  }
}
