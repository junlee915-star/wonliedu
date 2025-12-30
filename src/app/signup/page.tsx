'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function SignupPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 text-center">
                <h1 className="text-2xl font-bold mb-4">로그인 / 회원가입</h1>
                <p className="text-gray-600 mb-6">
                    WonliEdu는 이메일 인증(Magic Link) 방식을 사용하여 별도의 회원가입 절차 없이 로그인하면 계정이 생성됩니다.
                </p>
                <Link
                    href="/login"
                    className="block w-full py-3 bg-primary text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
                >
                    로그인 페이지로 이동
                </Link>
            </div>
        </div>
    );
}
