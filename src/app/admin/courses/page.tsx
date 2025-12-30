'use client';

import { useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

// Initialize supabase client directly here for client-side usage or use the lib
// Using process.env vars directly on client side for now (ensure they are NEXT_PUBLIC)
const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function AdminCoursesPage() {
    const [courses, setCourses] = useState([
        { id: 1, title: '원리강론 총서', category: '원리강론', count: 12 },
        { id: 2, title: '통일사상요강', category: '통일사상', count: 8 },
    ]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTitle, setNewTitle] = useState('');

    const handleAddCourse = async () => {
        // In a real app, you would call Supabase Insert here.
        // await supabase.from('courses').insert({ title: newTitle, ... })

        setCourses([...courses, { id: Date.now(), title: newTitle, category: '신규', count: 0 }]);
        setNewTitle('');
        setIsModalOpen(false);
        alert('강의가 추가되었습니다. (Demo)');
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">강의 관리</h1>
                    <p className="text-gray-500">등록된 강의 목록을 관리합니다.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-primary hover:bg-blue-900 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                >
                    <Plus size={20} /> 강의 추가
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4 font-semibold text-gray-700">강의명</th>
                            <th className="px-6 py-4 font-semibold text-gray-700">카테고리</th>
                            <th className="px-6 py-4 font-semibold text-gray-700">레슨 수</th>
                            <th className="px-6 py-4 font-semibold text-gray-700 text-right">관리</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {courses.map((course) => (
                            <tr key={course.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 text-gray-900 font-medium">{course.title}</td>
                                <td className="px-6 py-4 text-gray-600">
                                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">{course.category}</span>
                                </td>
                                <td className="px-6 py-4 text-gray-600">{course.count}강</td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <button className="text-gray-400 hover:text-primary transition-colors"><Edit size={18} /></button>
                                    <button className="text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Simple Add Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-xl w-96 shadow-2xl">
                        <h3 className="text-lg font-bold mb-4">새 강의 추가</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">강의 제목</label>
                                <input
                                    type="text"
                                    className="w-full border border-gray-300 rounded-lg p-2"
                                    value={newTitle}
                                    onChange={(e) => setNewTitle(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="mt-6 flex justify-end gap-2">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                            >
                                취소
                            </button>
                            <button
                                onClick={handleAddCourse}
                                disabled={!newTitle}
                                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-900 disabled:opacity-50"
                            >
                                추가하기
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
