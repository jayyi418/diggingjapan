import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* 브랜드 정보 */}
          <div className="md:col-span-1">
            <h2 className="text-xl font-bold mb-4">디깅재팬</h2>
            <p className="text-sm text-primary-foreground/80 mb-4">
              일본의 모든 것을 빠르고 안전하게!<br />
              패션, 의류, 생활용품 일본 직구 전문
            </p>
          </div>

          {/* 고객센터 */}
          <div>
            <h3 className="font-semibold mb-4">고객센터</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link href="/cs/faq" className="hover:text-primary-foreground transition-colors">
                  자주 묻는 질문
                </Link>
              </li>
              <li>
                <Link href="/cs/inquiry" className="hover:text-primary-foreground transition-colors">
                  1:1 문의
                </Link>
              </li>
              <li>
                <Link href="/cs/shipping" className="hover:text-primary-foreground transition-colors">
                  배송 안내
                </Link>
              </li>
              <li>
                <Link href="/cs/return" className="hover:text-primary-foreground transition-colors">
                  교환/반품 안내
                </Link>
              </li>
            </ul>
          </div>

          {/* 쇼핑 정보 */}
          <div>
            <h3 className="font-semibold mb-4">쇼핑 정보</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link href="/products?category=fashion" className="hover:text-primary-foreground transition-colors">
                  패션/의류
                </Link>
              </li>
              <li>
                <Link href="/products?category=shoes" className="hover:text-primary-foreground transition-colors">
                  신발
                </Link>
              </li>
              <li>
                <Link href="/products?category=accessories" className="hover:text-primary-foreground transition-colors">
                  가방/액세서리
                </Link>
              </li>
              <li>
                <Link href="/products?category=lifestyle" className="hover:text-primary-foreground transition-colors">
                  생활용품
                </Link>
              </li>
            </ul>
          </div>

          {/* 회사 정보 */}
          <div>
            <h3 className="font-semibold mb-4">회사 정보</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link href="/about" className="hover:text-primary-foreground transition-colors">
                  회사 소개
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary-foreground transition-colors">
                  이용약관
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-primary-foreground transition-colors">
                  개인정보처리방침
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* 하단 정보 */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8">
          <div className="text-sm text-primary-foreground/60">
            <p className="mb-2">
              상호명: 디깅재팬 | 대표: 이재현 | 사업자등록번호: 190-23-01830
            </p>
            <p className="mb-2">
              주소: 서울특별시 서대문구 연세로 50 | 고객센터:
            </p>
            <p className="mb-4">
              이메일: support@diggingjapan.com | 통신판매업신고: 제2024-서울서대문-0000호
            </p>
            <p>
              &copy; {new Date().getFullYear()} 디깅재팬. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
