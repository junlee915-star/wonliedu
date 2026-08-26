import Link from 'next/link';
import { Heart, Globe, Users, BookOpen, ArrowRight, Sparkles } from 'lucide-react';

export const metadata = {
    title: '가정연합 소개 | WonliEdu',
    description: '세계평화통일가정연합(가정연합)이 지향하는 가치와 비전, 그리고 축복결혼을 소개합니다.',
};

export default function IntroPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="bg-primary py-20 md:py-28 relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
                <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                    <div className="inline-flex items-center rounded-full px-4 py-1.5 border border-white/30 bg-white/10 backdrop-blur-md text-white font-medium mb-6">
                        <Globe className="w-4 h-4 mr-2 text-blue-300" />
                        <span className="text-sm">세계평화통일가정연합</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                        가정연합을 소개합니다
                    </h1>
                    <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
                        하나님을 부모로 모시는 인류 한 가족을 꿈꾸며, 참사랑과 참가정을 통해
                        평화로운 세상을 만들어가는 신앙 공동체입니다.
                    </p>
                </div>
            </section>

            {/* Who we are */}
            <section className="py-20">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-primary font-semibold tracking-wide uppercase mb-3 text-sm">Who We Are</h2>
                            <h3 className="text-3xl font-bold text-gray-900 mb-6">우리는 어떤 공동체인가요?</h3>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                가정연합은 참부모님(문선명·한학자 총재)의 말씀을 중심으로, 종교와 인종, 국경을 넘어
                                하나님 아래 한 가족 세계를 이루고자 하는 신앙 공동체입니다.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                &ldquo;건강한 가정이 건강한 사회의 기초&rdquo;라는 믿음으로 참가정운동을 펼치며,
                                그 중심에는 <strong className="text-primary">축복결혼(祝福結婚)</strong>이 있습니다.
                                축복은 참사랑을 중심한 부부의 연을 맺어 대를 이어가는 참된 가정을 세우는
                                가정연합의 핵심 의례입니다.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 rounded-2xl p-6 text-center">
                                <Heart className="mx-auto text-rose-500 mb-3" size={32} />
                                <p className="font-bold text-gray-900">참사랑</p>
                                <p className="text-sm text-gray-500 mt-1">위하는 삶의 실천</p>
                            </div>
                            <div className="bg-gray-50 rounded-2xl p-6 text-center">
                                <Users className="mx-auto text-blue-600 mb-3" size={32} />
                                <p className="font-bold text-gray-900">참가정</p>
                                <p className="text-sm text-gray-500 mt-1">4대 축복의 완성</p>
                            </div>
                            <div className="bg-gray-50 rounded-2xl p-6 text-center">
                                <Globe className="mx-auto text-emerald-600 mb-3" size={32} />
                                <p className="font-bold text-gray-900">세계평화</p>
                                <p className="text-sm text-gray-500 mt-1">하나님 아래 한 가족</p>
                            </div>
                            <div className="bg-gray-50 rounded-2xl p-6 text-center">
                                <BookOpen className="mx-auto text-amber-600 mb-3" size={32} />
                                <p className="font-bold text-gray-900">원리 말씀</p>
                                <p className="text-sm text-gray-500 mt-1">진리 탐구</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3 Blessings */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-primary font-semibold tracking-wide uppercase mb-3 text-sm">Core Value</h2>
                        <h3 className="text-3xl md:text-4xl font-bold text-gray-900">가정연합이 말하는 3대 축복</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                            <span className="text-4xl font-bold text-blue-100">01</span>
                            <h4 className="text-xl font-bold text-gray-900 mt-2 mb-3">개성완성</h4>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                하나님의 참사랑을 닮은 인격체로 성장하여, 몸과 마음이 하나 된
                                온전한 나를 이루어가는 것입니다.
                            </p>
                        </div>
                        <div className="bg-white rounded-2xl p-8 shadow-sm border-2 border-primary/20 relative">
                            <span className="text-4xl font-bold text-blue-100">02</span>
                            <h4 className="text-xl font-bold text-gray-900 mt-2 mb-3">가정완성</h4>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                축복결혼을 통해 부부의 연을 맺고, 참사랑의 가정을 이루어
                                자녀에게 참된 전통을 물려주는 것입니다.
                            </p>
                            <span className="absolute -top-3 right-6 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                                축복의 자리
                            </span>
                        </div>
                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                            <span className="text-4xl font-bold text-blue-100">03</span>
                            <h4 className="text-xl font-bold text-gray-900 mt-2 mb-3">주관성완성</h4>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                참사랑으로 만물을 다스리고 가꾸며, 하나님의 창조 이상을
                                이 땅에 실현해가는 것입니다.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-primary relative overflow-hidden">
                <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                    <Sparkles className="mx-auto text-secondary mb-6" size={40} />
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        더 깊이 알아보고 싶으신가요?
                    </h2>
                    <p className="text-blue-100 mb-10 text-lg max-w-2xl mx-auto">
                        쉽고 재미있는 이야기로 시작하는 &lsquo;행복의 길&rsquo;부터, 축복결혼에 대한 안내까지
                        WonliEdu가 안내해 드립니다.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link
                            href="/lectures/intro"
                            className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary font-bold rounded-xl hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                        >
                            행복의 길 시작하기 <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                        <Link
                            href="/blessing"
                            className="inline-flex items-center justify-center px-8 py-4 bg-secondary text-white font-bold rounded-xl hover:bg-yellow-600 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                        >
                            축복 안내 보기 <Heart className="ml-2 w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
