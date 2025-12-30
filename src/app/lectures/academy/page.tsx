'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { GraduationCap, PlayCircle, Book, CheckCircle, ArrowLeft, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface Lecture {
    id: string;
    title: string;
    category: string;
    duration: number;
    order_index: number;
}

// Group lectures by sub-categories if needed. 
// For now, since specific sub-categories aren't in the simplified 'lectures' table schema, 
// we will list them all or rely on 'description' or another convention for grouping.
// Given user request "Chapter-based list", we might simulate chapters if data permits, or just list them.
// Let's assume for now we list them ordered by 'order_index'.

export default function AcademyLecturesPage() {
    const [lectures, setLectures] = useState<Lecture[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchLectures() {
            const { data, error } = await supabase
                .from('lectures')
                .select('*')
                .eq('category', 'academy')
                .order('order_index', { ascending: true });

            if (error) {
                console.error('Error fetching academy lectures:', error);
            } else {
                setLectures(data || []);
            }
            setLoading(false);
        }

        fetchLectures();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-primary text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link href="/" className="inline-flex items-center text-blue-200 hover:text-white transition-colors mb-6">
                        <ArrowLeft size={16} className="mr-2" /> 메인으로 돌아가기
                    </Link>
                    <h1 className="text-3xl md:text-5xl font-bold flex items-center mb-4">
                        <GraduationCap className="mr-4" size={48} />
                        원리 아카데미
                    </h1>
                    <p className="text-blue-100 text-lg max-w-2xl">
                        체계적인 커리큘럼을 통해 말씀의 깊이를 더해가는 심화 학습 과정입니다.
                        진도율을 체크하고 수료증을 획득하세요.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content - Course List */}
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
                                {lectures.map((lecture, idx) => (
                                    <Link
                                        href={`/lectures/${lecture.id}`}
                                        key={lecture.id}
                                        className="flex items-center justify-between p-6 hover:bg-blue-50 transition-colors group"
                                    >
                                        <div className="flex items-center">
                                            <span className="w-8 text-gray-400 font-bold mr-4">{(idx + 1).toString().padStart(2, '0')}</span>
                                            {/* Mock completion status for now, logic needs auth to be real */}
                                            <PlayCircle className="text-gray-300 group-hover:text-primary mr-4 flex-shrink-0 transition-colors" size={24} />

                                            <div>
                                                <h3 className="font-medium text-lg text-gray-800 group-hover:text-primary transition-colors">
                                                    {lecture.title}
                                                </h3>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    {Math.floor(lecture.duration / 60)}분
                                                </p>
                                            </div>
                                        </div>
                                        <div className="opacity-0 group-hover:opacity-100 text-primary text-sm font-bold transition-opacity">
                                            강의 보기
                                        </div>
                                    </Link>
                                ))}
                                {lectures.length === 0 && (
                                    <div className="p-8 text-center text-gray-500">
                                        등록된 강의가 없습니다.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Progress Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-md p-6 sticky top-24 border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-6">나의 학습 현황</h3>

                            <div className="mb-6">
                                <div className="flex justify-between text-sm text-gray-600 mb-2">
                                    <span>전체 진행률</span>
                                    <span className="font-bold text-primary">0%</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2.5">
                                    <div className="bg-primary h-2.5 rounded-full" style={{ width: '0%' }}></div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <span className="text-gray-600 text-sm">총 강의 수</span>
                                    <span className="font-bold text-gray-900">{lectures.length}강</span>
                                </div>
                            </div>

                            <Link href="/login" className="block w-full text-center mt-6 py-3 bg-secondary text-white font-bold rounded-lg hover:bg-yellow-600 transition-colors shadow-md">
                                로그인하여 저장하기
                            </Link>
                            <p className="text-xs text-gray-500 text-center mt-3">
                                로그인하면 학습 기록이 저장됩니다.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
