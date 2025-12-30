'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Sparkles, Play, ArrowLeft, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

// Type definition for Lecture
interface Lecture {
    id: string;
    title: string;
    description: string;
    thumbnail_url: string;
    duration: number;
}

export default function IntroLecturesPage() {
    const [lectures, setLectures] = useState<Lecture[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchLectures() {
            // Fetch lectures with category 'intro' from Supabase
            const { data, error } = await supabase
                .from('lectures')
                .select('*')
                .eq('category', 'intro')
                .order('order_index', { ascending: true });

            if (error) {
                console.error('Error fetching intro lectures:', error);
            } else {
                setLectures(data || []);
            }
            setLoading(false);
        }

        fetchLectures();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="mb-8">
                    <Link href="/" className="inline-flex items-center text-gray-600 hover:text-primary transition-colors mb-4">
                        <ArrowLeft size={16} className="mr-2" /> 메인으로 돌아가기
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 flex items-center">
                        <Sparkles className="text-yellow-500 mr-3" /> 행복의 길
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl">
                        어렵고 딱딱한 이론이 아닌, 마음으로 느끼는 감동적인 이야기를 통해 원리의 진수에 다가갑니다.
                    </p>
                </div>

                {lectures.length === 0 ? (
                    <div className="text-center py-20 bg-white/50 rounded-2xl">
                        <p className="text-gray-500">등록된 강의가 없습니다. 관리자에게 문의하세요.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {lectures.map((lecture) => (
                            <Link href={`/lectures/${lecture.id}`} key={lecture.id} className="group block h-full">
                                <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full border border-white/50 transform group-hover:-translate-y-1 hover:ring-2 hover:ring-primary/20">
                                    <div className="relative h-56 overflow-hidden">
                                        <img
                                            src={lecture.thumbnail_url || 'https://via.placeholder.com/600x400'}
                                            alt={lecture.title}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                                            <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300 shadow-xl">
                                                <Play className="text-primary ml-1" fill="currentColor" size={24} />
                                            </div>
                                        </div>
                                        <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2.5 py-1 rounded-md backdrop-blur-sm font-medium">
                                            {Math.floor(lecture.duration / 60)}분
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                                            {lecture.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed">
                                            {lecture.description}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
