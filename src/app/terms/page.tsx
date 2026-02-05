
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function TermsOfServicePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-2xl font-bold mb-4">이용약관</h1>
          <div className="space-y-4">
            <h2 className="text-xl font-bold mt-6">제1조 (목적)</h2>
            <p>
              이 약관은 디깅재팬(이하 '회사')이 운영하는 웹사이트에서 제공하는 전자상거래 관련 서비스(이하 '서비스')를 이용함에 있어 회사와 이용자의 권리, 의무 및 책임사항을 규정함을 목적으로 합니다.
            </p>
            <h2 className="text-xl font-bold mt-6">제2조 (정의)</h2>
            <ul className="list-disc list-inside">
              <li>'몰'이란 회사가 재화 또는 용역(이하 '재화 등')을 이용자에게 제공하기 위하여 컴퓨터 등 정보통신설비를 이용하여 재화 등을 거래할 수 있도록 설정한 가상의 영업장을 말하며, 아울러 사이버몰을 운영하는 사업자의 의미로도 사용합니다.</li>
              <li>'이용자'란 '몰'에 접속하여 이 약관에 따라 '몰'이 제공하는 서비스를 받는 회원 및 비회원을 말합니다.</li>
              <li>'회원'이라 함은 '몰'에 개인정보를 제공하여 회원등록을 한 자로서, '몰'의 정보를 지속적으로 제공받으며, '몰'이 제공하는 서비스를 계속적으로 이용할 수 있는 자를 말합니다.</li>
            </ul>
            <h2 className="text-xl font-bold mt-6">제3조 (약관 등의 명시와 설명 및 개정)</h2>
            <p>
              '몰'은 이 약관의 내용과 상호 및 대표자 성명, 영업소 소재지 주소(소비자의 불만을 처리할 수 있는 곳의 주소를 포함), 전화번호, 사업자등록번호, 통신판매업신고번호, 개인정보관리책임자 등을 이용자가 쉽게 알 수 있도록 '몰'의 초기 서비스화면(전면)에 게시합니다.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
