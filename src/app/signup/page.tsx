'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Mail, Lock, Eye, EyeOff, User, Check } from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreements, setAgreements] = useState({
    all: false,
    terms: false,
    privacy: false,
    marketing: false,
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAgreementChange = (key: keyof typeof agreements) => {
    if (key === 'all') {
      const newValue = !agreements.all;
      setAgreements({
        all: newValue,
        terms: newValue,
        privacy: newValue,
        marketing: newValue,
      });
    } else {
      const newAgreements = { ...agreements, [key]: !agreements[key] };
      newAgreements.all =
        newAgreements.terms && newAgreements.privacy && newAgreements.marketing;
      setAgreements(newAgreements);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }

    if (!agreements.terms || !agreements.privacy) {
      alert('필수 약관에 동의해주세요.');
      return;
    }

    setIsLoading(true);

    // TODO: 실제 회원가입 로직 구현
    await new Promise((resolve) => setTimeout(resolve, 1000));

    alert('회원가입이 완료되었습니다!');
    setIsLoading(false);
    router.push('/login');
  };

  const handleSocialSignup = (provider: 'kakao' | 'naver') => {
    // TODO: 소셜 로그인 구현
    alert(`${provider === 'kakao' ? '카카오' : '네이버'} 회원가입 (준비 중)`);
  };

  const isPasswordValid = formData.password.length >= 8;
  const isPasswordMatch =
    formData.password === formData.confirmPassword &&
    formData.confirmPassword.length > 0;

  return (
    <>
      <Header />

      <main className="flex-1 bg-muted">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-lg shadow-sm p-8">
              <h1 className="text-2xl font-bold text-center mb-2">회원가입</h1>
              <p className="text-muted-foreground text-center mb-8">
                디깅재팬의 회원이 되어주세요
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    name="name"
                    placeholder="이름"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="pl-10"
                    required
                  />
                </div>

                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="email"
                    name="email"
                    placeholder="이메일"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="pl-10"
                    required
                  />
                </div>

                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="비밀번호 (8자 이상)"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="pl-10 pr-10"
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {formData.password && (
                  <p
                    className={`text-xs ${
                      isPasswordValid ? 'text-green-600' : 'text-red-500'
                    }`}
                  >
                    {isPasswordValid
                      ? '사용 가능한 비밀번호입니다'
                      : '비밀번호는 8자 이상이어야 합니다'}
                  </p>
                )}

                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="비밀번호 확인"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="pl-10 pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {formData.confirmPassword && (
                  <p
                    className={`text-xs ${
                      isPasswordMatch ? 'text-green-600' : 'text-red-500'
                    }`}
                  >
                    {isPasswordMatch
                      ? '비밀번호가 일치합니다'
                      : '비밀번호가 일치하지 않습니다'}
                  </p>
                )}

                <Separator className="my-6" />

                {/* 약관 동의 */}
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <div
                      onClick={() => handleAgreementChange('all')}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                        agreements.all
                          ? 'bg-primary border-primary'
                          : 'border-input'
                      }`}
                    >
                      {agreements.all && (
                        <Check className="h-3 w-3 text-primary-foreground" />
                      )}
                    </div>
                    <span className="font-medium">전체 동의</span>
                  </label>

                  <div className="pl-8 space-y-2">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <div
                        onClick={() => handleAgreementChange('terms')}
                        className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                          agreements.terms
                            ? 'bg-primary border-primary'
                            : 'border-input'
                        }`}
                      >
                        {agreements.terms && (
                          <Check className="h-2.5 w-2.5 text-primary-foreground" />
                        )}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        이용약관 동의 <span className="text-red-500">(필수)</span>
                      </span>
                    </label>

                    <label className="flex items-center gap-3 cursor-pointer">
                      <div
                        onClick={() => handleAgreementChange('privacy')}
                        className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                          agreements.privacy
                            ? 'bg-primary border-primary'
                            : 'border-input'
                        }`}
                      >
                        {agreements.privacy && (
                          <Check className="h-2.5 w-2.5 text-primary-foreground" />
                        )}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        개인정보 처리방침 동의{' '}
                        <span className="text-red-500">(필수)</span>
                      </span>
                    </label>

                    <label className="flex items-center gap-3 cursor-pointer">
                      <div
                        onClick={() => handleAgreementChange('marketing')}
                        className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                          agreements.marketing
                            ? 'bg-primary border-primary'
                            : 'border-input'
                        }`}
                      >
                        {agreements.marketing && (
                          <Check className="h-2.5 w-2.5 text-primary-foreground" />
                        )}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        마케팅 정보 수신 동의 (선택)
                      </span>
                    </label>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={isLoading || !isPasswordValid || !isPasswordMatch}
                >
                  {isLoading ? '가입 중...' : '회원가입'}
                </Button>
              </form>

              <div className="my-6 flex items-center gap-4">
                <Separator className="flex-1" />
                <span className="text-sm text-muted-foreground">또는</span>
                <Separator className="flex-1" />
              </div>

              {/* 소셜 회원가입 */}
              <div className="space-y-3">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full bg-[#FEE500] hover:bg-[#FEE500]/90 text-black border-[#FEE500]"
                  size="lg"
                  onClick={() => handleSocialSignup('kakao')}
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 3C6.477 3 2 6.477 2 10.5c0 2.47 1.607 4.647 4.033 5.905-.134.472-.861 3.04-.89 3.237 0 0-.017.139.073.192.09.053.196.024.196.024.258-.035 2.993-1.946 3.468-2.274.36.052.732.08 1.12.08 5.523 0 10-3.477 10-7.164C20 6.477 17.523 3 12 3z" />
                  </svg>
                  카카오로 시작하기
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  className="w-full bg-[#03C75A] hover:bg-[#03C75A]/90 text-white border-[#03C75A]"
                  size="lg"
                  onClick={() => handleSocialSignup('naver')}
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M16.273 12.845L7.376 3H3v18h4.727V11.155L16.624 21H21V3h-4.727z" />
                  </svg>
                  네이버로 시작하기
                </Button>
              </div>

              <p className="text-center text-sm text-muted-foreground mt-8">
                이미 회원이신가요?{' '}
                <Link href="/login" className="text-primary hover:underline font-medium">
                  로그인
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
