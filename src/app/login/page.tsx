'use client';

import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';
// NOTE: Ideally use @supabase/auth-ui-react but manual form is fine for now
import Link from 'next/link';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const router = useRouter();
    const supabase = createClient();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const { error } = await supabase.auth.signInWithOtp({
                email,
                options: {
                    emailRedirectTo: `${window.location.origin}/auth/callback`,
                },
            });

            if (error) throw error;
            setMessage('이메일로 로그인 링크를 보냈습니다. 확인해주세요!');
        } catch (error: any) {
            setMessage(error.message || '로그인 중 오류가 발생했습니다.');
        } finally {
            setLoading(false);
        }
    };

    const handleSocialLogin = async (provider: 'google' | 'kakao') => {
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: provider as any, // casting for now
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            });
            if (error) throw error;
        } catch (error: any) {
            setMessage(error.message);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
                <div className="mb-8 text-center">
                    <Link href="/" className="inline-flex items-center text-gray-500 hover:text-primary mb-6 transition-colors">
                        <ArrowLeft size={16} className="mr-2" /> 메인으로
                    </Link>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">로그인</h1>
                    <p className="text-gray-600">학습 진도를 저장하려면 로그인하세요.</p>
                </div>

                {message && (
                    <div className={`p-4 rounded-lg mb-6 text-sm ${message.includes('오류') ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                        {message}
                    </div>
                )}

                <div className="space-y-4">
                    <button
                        onClick={() => handleSocialLogin('google')}
                        className="w-full h-12 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-gray-700 bg-white"
                    >
                        <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5 mr-3" alt="Google" />
                        Google로 계속하기
                    </button>
                    <button
                        onClick={() => handleSocialLogin('kakao')}
                        className="w-full h-12 flex items-center justify-center rounded-lg hover:bg-[#FEE500]/90 transition-colors font-medium text-black/85 bg-[#FEE500]"
                    >
                        {/* Kakao Icon */}
                        <svg viewBox="0 0 24 24" className="w-5 h-5 mr-3" fill="currentColor">
                            <path d="M12 3C5.373 3 0 6.645 0 11.143c0 2.872 2.2 5.418 5.6 6.873-.2.743-.8 2.7-.9 3.1 0 0-.1.2.1.3.2 0 .2-.1.3-.2 2.2-1.5 4.6-3.2 5.6-3.9.4.1.9.1 1.3.1 6.627 0 12-3.645 12-8.143S18.627 3 12 3z" />
                        </svg>
                        카카오로 계속하기
                    </button>
                </div>

                <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">또는 이메일로 로그인</span>
                    </div>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">이메일 주소</label>
                        <input
                            type="email"
                            id="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            placeholder="name@example.com"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full h-12 bg-primary text-white font-bold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : '이메일로 로그인 링크 받기'}
                    </button>
                </form>
            </div>
        </div>
    );
}
