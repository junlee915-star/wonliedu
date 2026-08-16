'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
    ArrowLeft,
    Loader2,
    CheckCircle2,
    Circle,
    GraduationCap,
    Users,
    FileText,
    HandHeart,
    Heart,
} from 'lucide-react';
import { createClient } from '@/utils/supabase/client';

interface ChecklistItem {
    id: string;
    category: 'education' | 'counseling' | 'document' | 'pledge';
    title: string;
    description: string | null;
    order_index: number;
}

interface LectureSummary {
    category: 'intro' | 'academy' | 'blessing';
    total: number;
    completed: number;
}

const CATEGORY_META: Record<ChecklistItem['category'], { label: string; icon: any; color: string }> = {
    education: { label: '교육', icon: GraduationCap, color: 'text-blue-600 bg-blue-50' },
    counseling: { label: '상담', icon: Users, color: 'text-emerald-600 bg-emerald-50' },
    pledge: { label: '서약', icon: HandHeart, color: 'text-rose-600 bg-rose-50' },
    document: { label: '서류', icon: FileText, color: 'text-amber-600 bg-amber-50' },
};

const TRACK_META: Record<LectureSummary['category'], { label: string; href: string }> = {
    intro: { label: '행복의 길', href: '/lectures/intro' },
    academy: { label: '원리 아카데미', href: '/lectures/academy' },
    blessing: { label: '축복 예비교육', href: '/blessing/curriculum' },
};

export default function BlessingPreparePage() {
    const [loading, setLoading] = useState(true);
    const [userId, setUserId] = useState<string | null>(null);
    const [items, setItems] = useState<ChecklistItem[]>([]);
    const [doneItemIds, setDoneItemIds] = useState<Set<string>>(new Set());
    const [tracks, setTracks] = useState<LectureSummary[]>([]);
    const [saving, setSaving] = useState<string | null>(null);
    const supabase = createClient();

    useEffect(() => {
        async function fetchData() {
            const { data: { session } } = await supabase.auth.getSession();
            const uid = session?.user?.id || null;
            setUserId(uid);

            const { data: itemData } = await supabase
                .from('blessing_checklist_items')
                .select('*')
                .order('order_index', { ascending: true });
            setItems((itemData as unknown as ChecklistItem[]) || []);

            const { data: lectureData } = await supabase
                .from('lectures')
                .select('id, category');

            const categories: LectureSummary['category'][] = ['intro', 'academy', 'blessing'];
            const totals: Record<string, number> = {};
            (lectureData || []).forEach((l: any) => {
                totals[l.category] = (totals[l.category] || 0) + 1;
            });

            let lectureProgress: any[] = [];
            let checklistProgress: any[] = [];

            if (uid) {
                const { data: pData } = await supabase
                    .from('progress')
                    .select('lecture_id, is_completed')
                    .eq('user_id', uid)
                    .eq('is_completed', true) as any;
                lectureProgress = pData || [];

                const { data: bData } = await supabase
                    .from('blessing_progress')
                    .select('item_id, is_completed')
                    .eq('user_id', uid)
                    .eq('is_completed', true) as any;
                checklistProgress = bData || [];
            }

            const completedLectureIds = new Set(lectureProgress.map((p: any) => p.lecture_id));
            const completedByCategory: Record<string, number> = {};
            (lectureData || []).forEach((l: any) => {
                if (completedLectureIds.has(l.id)) {
                    completedByCategory[l.category] = (completedByCategory[l.category] || 0) + 1;
                }
            });

            setTracks(
                categories.map((c) => ({
                    category: c,
                    total: totals[c] || 0,
                    completed: completedByCategory[c] || 0,
                }))
            );

            setDoneItemIds(new Set(checklistProgress.map((p: any) => p.item_id)));
            setLoading(false);
        }

        fetchData();
    }, [supabase]);

    const toggleItem = async (itemId: string) => {
        if (!userId) return;
        const nowDone = !doneItemIds.has(itemId);
        setSaving(itemId);

        // optimistic update
        setDoneItemIds((prev) => {
            const next = new Set(prev);
            if (nowDone) next.add(itemId);
            else next.delete(itemId);
            return next;
        });

        const { error } = await supabase
            .from('blessing_progress')
            .upsert(
                {
                    user_id: userId,
                    item_id: itemId,
                    is_completed: nowDone,
                    completed_at: nowDone ? new Date().toISOString() : null,
                    updated_at: new Date().toISOString(),
                } as any,
                { onConflict: 'user_id, item_id' }
            );

        if (error) {
            console.error('Error saving blessing checklist progress:', error);
            // revert on failure
            setDoneItemIds((prev) => {
                const next = new Set(prev);
                if (nowDone) next.delete(itemId);
                else next.add(itemId);
                return next;
            });
        }
        setSaving(null);
    };

    const grouped = useMemo(() => {
        const map = new Map<ChecklistItem['category'], ChecklistItem[]>();
        items.forEach((item) => {
            const list = map.get(item.category) || [];
            list.push(item);
            map.set(item.category, list);
        });
        return map;
    }, [items]);

    const overallPct = useMemo(() => {
        const lectureTotal = tracks.reduce((s, t) => s + t.total, 0);
        const lectureDone = tracks.reduce((s, t) => s + t.completed, 0);
        const checklistTotal = items.length;
        const checklistDone = doneItemIds.size;
        const total = lectureTotal + checklistTotal;
        const done = lectureDone + checklistDone;
        return total > 0 ? Math.round((done / total) * 100) : 0;
    }, [tracks, items, doneItemIds]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-gradient-to-br from-rose-600 to-primary text-white py-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link href="/blessing" className="inline-flex items-center text-rose-100 hover:text-white transition-colors mb-6">
                        <ArrowLeft size={16} className="mr-2" /> 축복 안내로 돌아가기
                    </Link>
                    <h1 className="text-3xl md:text-5xl font-bold flex items-center mb-4">
                        <Heart className="mr-4" size={40} />
                        축복 준비 체크리스트
                    </h1>
                    <p className="text-rose-50 text-lg max-w-2xl">
                        교육 이수부터 상담, 서약, 서류까지 — 축복을 준비하는 과정을 한눈에 확인하고 관리하세요.
                    </p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {!userId && (
                    <div className="mb-8 bg-white border border-amber-200 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-gray-700">
                            로그인하면 나의 준비 현황을 저장하고, 체크리스트를 직접 체크할 수 있습니다.
                        </p>
                        <Link href="/login" className="whitespace-nowrap px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-blue-800 transition-colors">
                            로그인 / 회원가입
                        </Link>
                    </div>
                )}

                {/* Overall progress */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-10">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-gray-900">전체 준비 진행률</h2>
                        <span className="text-2xl font-bold text-primary">{overallPct}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3 mb-8">
                        <div className="bg-gradient-to-r from-rose-500 to-primary h-3 rounded-full transition-all" style={{ width: `${overallPct}%` }}></div>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4">
                        {tracks.map((t) => {
                            const pct = t.total > 0 ? Math.round((t.completed / t.total) * 100) : 0;
                            return (
                                <Link
                                    key={t.category}
                                    href={TRACK_META[t.category].href}
                                    className="p-4 rounded-xl border border-gray-100 hover:border-primary/30 hover:shadow-md transition-all"
                                >
                                    <p className="font-bold text-gray-900 mb-1">{TRACK_META[t.category].label}</p>
                                    <p className="text-sm text-gray-500 mb-3">{t.completed} / {t.total}강 완료</p>
                                    <div className="w-full bg-gray-100 rounded-full h-2">
                                        <div className="bg-primary h-2 rounded-full" style={{ width: `${pct}%` }}></div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Checklist by category */}
                <div className="space-y-8">
                    {(Object.keys(CATEGORY_META) as ChecklistItem['category'][]).map((cat) => {
                        const list = grouped.get(cat) || [];
                        if (list.length === 0) return null;
                        const meta = CATEGORY_META[cat];
                        const Icon = meta.icon;

                        return (
                            <div key={cat} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                                <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3">
                                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${meta.color}`}>
                                        <Icon size={18} />
                                    </div>
                                    <h3 className="font-bold text-gray-900">{meta.label} 준비사항</h3>
                                </div>
                                <div className="divide-y divide-gray-50">
                                    {list.map((item) => {
                                        const done = doneItemIds.has(item.id);
                                        return (
                                            <button
                                                key={item.id}
                                                onClick={() => toggleItem(item.id)}
                                                disabled={!userId || saving === item.id}
                                                className={`w-full flex items-start gap-4 p-5 text-left transition-colors ${userId ? 'hover:bg-gray-50 cursor-pointer' : 'cursor-default'}`}
                                            >
                                                {saving === item.id ? (
                                                    <Loader2 className="mt-0.5 flex-shrink-0 animate-spin text-gray-400" size={22} />
                                                ) : done ? (
                                                    <CheckCircle2 className="mt-0.5 flex-shrink-0 text-green-500" size={22} />
                                                ) : (
                                                    <Circle className="mt-0.5 flex-shrink-0 text-gray-300" size={22} />
                                                )}
                                                <div>
                                                    <p className={`font-medium ${done ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                                                        {item.title}
                                                    </p>
                                                    {item.description && (
                                                        <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                                                    )}
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                    {items.length === 0 && (
                        <div className="p-8 text-center text-gray-500 bg-white rounded-2xl border border-gray-100">
                            등록된 준비 항목이 없습니다.
                        </div>
                    )}
                </div>

                <p className="text-xs text-gray-400 text-center mt-10">
                    ※ 위 준비사항은 국가/지역/공동체에 따라 세부 내용이 다를 수 있습니다. 정확한 안내는 소속 교회(가정교회)를 통해 확인해주세요.
                </p>
            </div>
        </div>
    );
}
