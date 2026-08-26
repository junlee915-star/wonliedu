import Link from 'next/link';
import { Heart, ArrowRight, CheckCircle2, GraduationCap, ClipboardList, Quote } from 'lucide-react';

export const metadata = {
    title: '축복 안내 | WonliEdu',
    description: '가정연합 축복결혼의 의미와 가치를 소개하고, 축복을 준비하는 과정을 안내합니다.',
};

export default function BlessingPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-rose-50 via-white to-blue-50">
                <div className="absolute -top-20 -right-20 w-96 h-96 bg-rose-100 rounded-full blur-3xl opacity-60"></div>
                <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-60"></div>
                <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                    <div className="inline-flex items-center rounded-full px-4 py-1.5 border border-rose-200 bg-rose-50 text-rose-600 font-medium mb-6">
                        <Heart className="w-4 h-4 mr-2" />
                        <span className="text-sm">가정연합 축복결혼</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                        참사랑으로 완성되는<br />
                        <span className="text-primary">평생의 약속, 축복</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-10">
                        축복은 하나님을 중심한 참사랑의 부부로 새롭게 태어나, 참된 가정의 전통을
                        대대로 이어가는 가정연합의 핵심 의례입니다.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/blessing/prepare"
                            className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-blue-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                        >
                            축복 준비 시작하기 <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                        <Link
                            href="/blessing/curriculum"
                            className="inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-primary/20 text-primary font-bold rounded-xl hover:bg-blue-50 transition-all"
                        >
                            교육과정 살펴보기 <GraduationCap className="ml-2 w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* What is Blessing */}
            <section className="py-20">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <h2 className="text-primary font-semibold tracking-wide uppercase mb-3 text-sm">What is Blessing</h2>
                        <h3 className="text-3xl md:text-4xl font-bold text-gray-900">축복이란 무엇인가요?</h3>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-6">
                            <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center mb-4">
                                <Heart className="text-rose-600" size={22} />
                            </div>
                            <h4 className="font-bold text-lg text-gray-900 mb-2">참사랑의 회복</h4>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                타락으로 잃어버린 참된 사랑의 혈통을 회복하고, 하나님을 부모로 모시는
                                새로운 출발을 의미합니다.
                            </p>
                        </div>
                        <div className="p-6">
                            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                                <CheckCircle2 className="text-blue-600" size={22} />
                            </div>
                            <h4 className="font-bold text-lg text-gray-900 mb-2">참가정의 시작</h4>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                축복을 통해 맺어진 부부는 참된 사랑과 신뢰를 바탕으로 자녀에게
                                건강한 전통을 물려주는 참가정을 이룹니다.
                            </p>
                        </div>
                        <div className="p-6">
                            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mb-4">
                                <GraduationCap className="text-amber-600" size={22} />
                            </div>
                            <h4 className="font-bold text-lg text-gray-900 mb-2">준비된 마음</h4>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                축복은 즉흥적인 이벤트가 아니라, 원리 말씀 교육과 신앙 상담을 통해
                                차근차근 마음과 정성을 준비하는 여정입니다.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimony placeholder */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <Quote className="mx-auto text-primary/30 mb-6" size={40} />
                    <p className="text-xl md:text-2xl text-gray-700 font-medium leading-relaxed mb-6">
                        &ldquo;축복을 준비하며 배운 원리 말씀 하나하나가, 결혼을 넘어 인생 전체를
                        바라보는 새로운 눈을 열어주었습니다.&rdquo;
                    </p>
                    <p className="text-gray-500 text-sm">— 축복가정 간증 (예시 · 실제 간증으로 교체해주세요)</p>
                </div>
            </section>

            {/* Process overview */}
            <section className="py-20">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <h2 className="text-primary font-semibold tracking-wide uppercase mb-3 text-sm">How it works</h2>
                        <h3 className="text-3xl md:text-4xl font-bold text-gray-900">축복까지의 과정</h3>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { step: '01', title: '가정연합 소개', desc: '가정연합과 참부모님의 말씀을 알아갑니다.', href: '/intro' },
                            { step: '02', title: '원리 교육 이수', desc: '행복의 길 · 원리 아카데미 · 축복 예비교육을 수강합니다.', href: '/blessing/curriculum' },
                            { step: '03', title: '준비사항 체크', desc: '상담, 서약, 서류 등 필요한 준비를 하나씩 완료합니다.', href: '/blessing/prepare' },
                            { step: '04', title: '축복 신청 · 예식', desc: '소속 교회를 통해 신청서를 제출하고 축복식을 준비합니다.', href: '/blessing/prepare' },
                        ].map((s) => (
                            <Link href={s.href} key={s.step} className="group block p-6 rounded-2xl border border-gray-100 hover:border-primary/30 hover:shadow-lg transition-all">
                                <span className="text-3xl font-bold text-blue-100 group-hover:text-blue-200 transition-colors">{s.step}</span>
                                <h4 className="font-bold text-gray-900 mt-3 mb-2">{s.title}</h4>
                                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-primary relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
                <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                    <ClipboardList className="mx-auto text-secondary mb-6" size={40} />
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        지금, 축복 준비를 시작해보세요
                    </h2>
                    <p className="text-blue-100 mb-10 text-lg max-w-2xl mx-auto">
                        회원가입 후 준비 체크리스트와 교육과정 진도율을 저장하고 관리할 수 있습니다.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link
                            href="/blessing/prepare"
                            className="px-8 py-4 bg-white text-primary font-bold rounded-xl hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                        >
                            준비사항 확인하기
                        </Link>
                        <Link
                            href="/login"
                            className="px-8 py-4 bg-transparent border-2 border-white/30 text-white font-bold rounded-xl hover:bg-white/10 transition-all"
                        >
                            무료 회원가입
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
