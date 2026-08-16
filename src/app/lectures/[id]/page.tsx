'use client';

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import VideoPlayer from '@/components/VideoPlayer';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, Loader2 } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';

interface Lecture {
    id: string;
    title: string;
    description: string;
    video_url: string;
    category: string;
}

export default function LectureDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const [lecture, setLecture] = useState<Lecture | null>(null);
    const [loading, setLoading] = useState(true);
    const [completed, setCompleted] = useState(false);
    const [lastPosition, setLastPosition] = useState(0);
    const [user, setUser] = useState<any>(null);
    const supabase = createClient();

    useEffect(() => {
        async function fetchData() {
            // 1. Get current user
            const { data: { session } } = await supabase.auth.getSession();
            setUser(session?.user || null);

            // 2. Fetch lecture details
            const { data: lectureData, error: lectureError } = await supabase
                .from('lectures')
                .select('*')
                .eq('id', id)
                .single();

            if (lectureError) {
                console.error('Error fetching lecture:', lectureError);
                setLoading(false);
                return;
            }
            setLecture(lectureData);

            // 3. Fetch user progress if logged in
            if (session?.user) {
                const { data: progressData } = await supabase
                    .from('progress')
                    .select('*')
                    .eq('user_id', session.user.id)
                    .eq('lecture_id', id)
                    .single() as any;

                if (progressData) {
                    setCompleted(progressData.is_completed);
                    setLastPosition(progressData.last_position || 0);
                }
            }

            setLoading(false);
        }

        fetchData();
    }, [id, supabase]);

    const handleVideoProgress = async (progress: { played: number; playedSeconds: number }) => {
        if (!user) return; // Only track if logged in

        // Check completion (90% OR > 60 seconds for testing/easy completion)
        const isFinished = progress.played > 0.9 || progress.playedSeconds > 60;

        if (isFinished && !completed) {
            setCompleted(true);
            await saveProgress(progress.playedSeconds, true);
        }

        // Save progress periodically (handled by video ended mainly or debounce, here we save on significant events or just check completion)
        // If we want to save position for resume, we should do it here but maybe debounced.
        // For now, let's keep it simple: completion triggers save.
    };

    const handleVideoEnded = async () => {
        if (!user) return;
        setCompleted(true);
        await saveProgress(0, true);
    };

    const saveProgress = async (seconds: number, isCompleted: boolean) => {
        if (!user || !lecture) return;

        const { error } = await supabase
            .from('progress')
            .upsert({
                user_id: user.id,
                lecture_id: lecture.id,
                last_position: Math.round(seconds),
                is_completed: isCompleted,
                updated_at: new Date().toISOString()
            } as any, { onConflict: 'user_id, lecture_id' });

        if (error) console.error('Error saving progress:', error);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center text-white">
                <Loader2 className="animate-spin mr-2" /> 로딩 중...
            </div>
        );
    }

    if (!lecture) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">강의를 찾을 수 없습니다.</h1>
                    <Link href="/" className="text-primary hover:underline">메인으로 돌아가기</Link>
                </div>
            </div>
        );
    }

    const backLink =
        lecture.category === 'intro'
            ? '/lectures/intro'
            : lecture.category === 'blessing'
                ? '/blessing/curriculum'
                : '/lectures/academy';

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <nav className="bg-gray-800 p-4 border-b border-gray-700">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <Link href={backLink} className="flex items-center text-gray-300 hover:text-white transition-colors">
                        <ArrowLeft size={20} className="mr-2" />
                        목록으로
                    </Link>
                    <h1 className="font-bold truncate max-w-md hidden md:block text-gray-100">{lecture.title}</h1>
                    <div className="w-20"></div>
                </div>
            </nav>

            <div className="max-w-5xl mx-auto p-4 md:p-8">
                <div className="mb-6">
                    <VideoPlayer
                        url={lecture.video_url}
                        initialProgress={lastPosition}
                        onProgress={handleVideoProgress}
                        onEnded={handleVideoEnded}
                    />
                </div>

                <div className="flex items-start justify-between gap-8 animate-in slide-in-from-bottom-4 duration-500">
                    <div className="flex-1">
                        <h1 className="text-2xl md:text-3xl font-bold mb-4">{lecture.title}</h1>
                        <p className="text-gray-300 leading-relaxed text-lg whitespace-pre-line">
                            {lecture.description}
                        </p>
                    </div>

                    {completed && (
                        <div className="bg-green-600/20 border border-green-500/50 rounded-lg p-4 flex flex-col items-center animate-in zoom-in duration-300">
                            <CheckCircle className="text-green-500 mb-2" size={32} />
                            <span className="text-green-400 font-bold whitespace-nowrap">수강 완료</span>
                        </div>
                    )}
                </div>

                {!user && (
                    <div className="mt-12 bg-gray-800 rounded-lg p-6 text-center border border-gray-700">
                        <p className="text-gray-300 mb-4">로그인하면 진도율을 저장하고 이어볼 수 있습니다.</p>
                        <Link href="/login" className="inline-block px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors">로그인하기</Link>
                    </div>
                )}
            </div>
        </div>
    );
}
