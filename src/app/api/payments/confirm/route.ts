import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { paymentKey, orderId, amount } = await request.json();

    // 시크릿 키를 Base64로 인코딩
    const secretKey = process.env.TOSS_SECRET_KEY;
    if (!secretKey) {
      return NextResponse.json(
        { error: '서버 설정 오류: 시크릿 키가 없습니다.' },
        { status: 500 }
      );
    }

    const encryptedSecretKey = 'Basic ' + Buffer.from(secretKey + ':').toString('base64');

    // 토스페이먼츠 결제 승인 API 호출
    const response = await fetch('https://api.tosspayments.com/v1/payments/confirm', {
      method: 'POST',
      headers: {
        Authorization: encryptedSecretKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        paymentKey,
        orderId,
        amount,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      // 결제 실패
      return NextResponse.json(data, { status: response.status });
    }

    // 결제 성공
    // TODO: 여기에 주문 정보 저장, 재고 차감 등 비즈니스 로직 추가
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error('결제 승인 오류:', error);
    return NextResponse.json(
      { error: '결제 승인 처리 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
