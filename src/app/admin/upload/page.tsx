'use client';

import { useState } from 'react';
import { UploadCloud, Video, FileText } from 'lucide-react';

export default function AdminUploadPage() {
    const [dragActive, setDragActive] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        videoUrl: '',
        courseId: '1' // default to first course
    });

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            // Handle file upload
            alert("파일 업로드 준비 중입니다.");
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('강의가 등록되었습니다. (Demo)');
        setFormData({ title: '', description: '', videoUrl: '', courseId: '1' });
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-900 mb-8">새 강의 업로드</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Col: Upload Area */}
                <div className="lg:col-span-2 space-y-6">
                    <div
                        className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors ${dragActive ? 'border-primary bg-blue-50' : 'border-gray-300 hover:border-primary'
                            }`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                    >
                        <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <UploadCloud size={32} className="text-gray-500" />
                        </div>
                        <p className="text-lg font-medium text-gray-900 mb-2">동영상 파일을 이곳에 드래그하세요</p>
                        <p className="text-sm text-gray-500 mb-4">또는 파일 선택을 클릭하여 업로드</p>
                        <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50">
                            파일 선택
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">강의 제목</label>
                            <input
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                type="text"
                                placeholder="예: 제1장 창조원리 1절"
                                className="w-full border border-gray-300 rounded-lg p-3 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">비디오 URL (YouTube/Vimeo)</label>
                            <input
                                value={formData.videoUrl}
                                onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                                type="text"
                                placeholder="https://youtube.com/..."
                                className="w-full border border-gray-300 rounded-lg p-3 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">강의 요약 및 설명</label>
                            <textarea
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                rows={4}
                                className="w-full border border-gray-300 rounded-lg p-3 text-sm"
                                placeholder="강의에 대한 주요 내용을 요약하세요."
                            ></textarea>
                        </div>
                        <div className="flex justify-end pt-2">
                            <button type="submit" className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-900 transition-colors">
                                업로드 및 저장
                            </button>
                        </div>
                    </form>
                </div>

                {/* Right Col: Info */}
                <div className="space-y-6">
                    <div className="bg-blue-50 p-6 rounded-xl">
                        <h3 className="font-bold text-primary mb-2 flex items-center gap-2">
                            <Video size={18} /> 업로드 가이드
                        </h3>
                        <ul className="text-sm text-blue-800 space-y-2 list-disc pl-4">
                            <li>MP4, MOV, WebM 형식을 지원합니다.</li>
                            <li>최대 파일 크기는 2GB입니다.</li>
                            <li>해상도는 1080p 이상을 권장합니다.</li>
                        </ul>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-gray-200">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <FileText size={18} /> 최근 업로드
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-0">
                                <div className="w-12 h-12 bg-gray-100 rounded-lg flex-shrink-0"></div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900 line-clamp-1">창조목적의 완성</p>
                                    <p className="text-xs text-gray-500">2분 전 완료</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-0">
                                <div className="w-12 h-12 bg-gray-100 rounded-lg flex-shrink-0"></div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900 line-clamp-1">타락의 결과</p>
                                    <p className="text-xs text-gray-500">1시간 전 완료</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
