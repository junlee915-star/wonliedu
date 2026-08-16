'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart, PlayCircle, Book, ArrowLeft, Loader2, Sparkles, GraduationCap, CheckCircle2 } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';

interface Lecture {
    id: string;
    title: string;
    description: string;
    duration: number;
    order_index: number;
}

export default function BlessingCurriculumPage() {
    const [lectures, setLectures] = useState<Lecture[]>([]);
    const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
    const [loading, setLoading] = useState(true);
    const [userId, setUserId] = useState<string | null>(null);
    const supabase = createClient();

    useEffect(() => {
        async function fetchData() {
            const { data: { session } } = await supabase.auth.getSession();
            setUserId(session?.user?.id || null);

            const { data, error } = await supabase
                .from('lectures')
                .select('*')
                .eq('category', 'blessing')
                .order('order_index', { ascending: true });

            if (error) {
                console.error('Error fetching blessing lectures:', error);
            } else {
                setLectures((data as unknown as Lecture[]) || []);
            }

            if (session?.user && data) {
                const { data: progressData } = await supabase
                    .from('progress')
                    .select('lecture_id, is_completed')
                    .eq('user_id', session.user.id) as any;

                const done = new Set<string>(
                    (progressData || [])
                        .filter((p: any) => p.is_completed)
                        .map((p: any) => p.lecture_id)
                );
                setCompletedIds(done);
            }

            setLoading(false);
        }

        fetchData();
    }, [supabase]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
        );
    }

    const progressPct = lectures.length > 0 ? Math.round((completedIds.size / lectures.length) * 100) : 0;

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-gradient-to-br from-rose-600 to-primary text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link href="/blessing" className="inline-flex items-center text-rose-100 hover:text-white transition-colors mb-6">
                        <ArrowLeft size={16} className="mr-2" /> 축복 안내로 돌아가기
                    </Link>
                    <h1 className="text-3xl md:text-5xl font-bold flex items-center mb-4">
                        <Heart className="mr-4" size={40} />
                        축복 준비 교육과정
                    </h1>
                    <p className="text-rose-50 text-lg max-w-2xl">
                        축복의 의미와 참가정의 가치를 배우는 예비교육 과정입니다.
                        모든 강의를 완료하면 준비 체크리스트가 자동으로 업데이트됩니다.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                                <h2 className="text-xl font-bold text-gray-800 flex items-center">
                                    <Book className="mr-2 text-primary" size={20} />
                                    전체 커리큘럼
                                </h2>
                                <span className="text-sm text-gray-500 font-medium">{lectures.length} 강의</span>
                            </div>
                            <div className="divide-y divide-gray-100">
                                {lectures.map((lecture, idx) => {
                                    const done = completedIds.has(lecture.id);
                                    return (
                                        <Link
                                            href={`/lectures/${lecture.id}`}
                                            key={lecture.id}
                                            className="flex items-center justify-between p-6 hover:bg-rose-50 transition-colors group"
                                        >
                                            <div className="flex items-center">
                                                <span className="w-8 text-gray-400 font-bold mr-4">{(idx + 1).toString().padStart(2, '0')}</span>
                                                {done ? (
                                                    <CheckCircle2 className="text-green-500 mr-4 flex-shrink-0" size={24} />
                                                ) : (
                                                    <PlayCircle className="text-gray-300 group-hover:text-primary mr-4 flex-shrink-0 transition-colors" size={24} />
                                                )}
                                                <div>
                                                    <h3 className="font-medium text-lg text-gray-800 group-hover:text-primary transition-colors">
                                                        {lecture.title}
                                                    </h3>
                                                    <p className="text-sm text-gray-500 mt-1">
                                                        {Math.floor((lecture.duration || 0) / 60)}분
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="opacity-0 group-hover:opacity-100 text-primary text-sm font-bold transition-opacity">
                                                강의 보기
                                            </div>
                                        </Link>
                                    );
                                })}
                                {lectures.length === 0 && (
                                    <div className="p-8 text-center text-gray-500">
                                        등록된 강의가 없습니다.
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Related tracks */}
                        <div className="grid sm:grid-cols-2 gap-4">
                            <Link href="/lectures/intro" className="flex items-center gap-4 p-5 bg-white rounded-xl border border-gray-200 hover:border-primary/30 hover:shadow-md transition-all">
                                <Sparkles className="text-yellow-500 flex-shrink-0" size={28} />
                                <div>
                                    <p className="font-bold text-gray-900">행복의 길</p>
                                    <p className="text-sm text-gray-500">가정연합 입문 강의 보기</p>
                                </div>
                            </Link>
                            <Link href="/lectures/academy" className="flex items-center gap-4 p-5 bg-white rounded-xl border border-gray-200 hover:border-primary/30 hover:shadow-md transition-all">
                                <GraduationCap className="text-blue-500 flex-shrink-0" size={28} />
                                <div>
                                    <p className="font-bold text-gray-900">원리 아카데미</p>
                                    <p className="text-sm text-gray-500">심화 교육과정 보기</p>
                                </div>
                            </Link>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-md p-6 sticky top-24 border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-6">나의 교육 진행률</h3>
                            <div className="mb-6">
                                <div className="flex justify-between text-sm text-gray-600 mb-2">
                                    <span>축복 예비교육</span>
                                    <span className="font-bold text-primary">{progressPct}%</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2.5">
                                    <div className="bg-primary h-2.5 rounded-full transition-all" style={{ width: `${progressPct}%` }}></div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <span className="text-gray-600 text-sm">총 강의 수</span>
                                    <span className="font-bold text-gray-900">{lectures.length}강</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                                    <span className="text-gray-600 text-sm">완료</span>
                                    <span className="font-bold text-green-600">{completedIds.size}강</span>
                                </div>
                            </div>

                            {!userId ? (
                                <>
                                    <Link href="/login" className="block w-full text-center mt-6 py-3 bg-secondary text-white font-bold rounded-lg hover:bg-yellow-600 transition-colors shadow-md">
                                        로그인하여 저장하기
                                    </Link>
                                    <p className="text-xs text-gray-500 text-center mt-3">
                                        로그인하면 학습 기록이 저장됩니다.
                                    </p>
                                </>
                            ) : (
                                <Link href="/blessing/prepare" className="block w-full text-center mt-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-blue-800 transition-colors shadow-md">
                                    준비 체크리스트로 이동
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
