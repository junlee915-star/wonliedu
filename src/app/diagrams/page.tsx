'use client';

import { useState } from 'react';

// Diagram Components
const CreationPrinciple = () => (
    <svg viewBox="0 0 800 500" className="w-full h-full p-4">
        {/* God */}
        <g transform="translate(400, 100)">
            <circle cx="0" cy="0" r="60" fill="url(#godGradient)" stroke="#f59e0b" strokeWidth="3" />
            <text x="0" y="5" textAnchor="middle" fill="white" fontWeight="bold" fontSize="16">하나님</text>
            <text x="0" y="25" textAnchor="middle" fill="white" fontSize="12">(정)</text>
        </g>

        {/* Subject & Object */}
        <g transform="translate(250, 300)">
            <circle cx="0" cy="0" r="50" fill="#e0f2fe" stroke="#1e3a8a" strokeWidth="2" />
            <text x="0" y="5" textAnchor="middle" fill="#1e3a8a" fontWeight="bold">주체</text>
            <text x="0" y="25" textAnchor="middle" fill="#1e3a8a" fontSize="12">(분)</text>
        </g>

        <g transform="translate(550, 300)">
            <circle cx="0" cy="0" r="50" fill="#e0f2fe" stroke="#1e3a8a" strokeWidth="2" />
            <text x="0" y="5" textAnchor="middle" fill="#1e3a8a" fontWeight="bold">대상</text>
            <text x="0" y="25" textAnchor="middle" fill="#1e3a8a" fontSize="12">(분)</text>
        </g>

        {/* New Entity */}
        <g transform="translate(400, 450)">
            <rect x="-60" y="-30" width="120" height="60" rx="10" fill="#1e3a8a" />
            <text x="0" y="5" textAnchor="middle" fill="white" fontWeight="bold">합성체</text>
            <text x="0" y="25" textAnchor="middle" fill="white" fontSize="12">(합)</text>
        </g>

        {/* Arrows (Give & Take) */}
        <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
            </marker>
            <radialGradient id="godGradient" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#fcd34d" />
                <stop offset="100%" stopColor="#d97706" />
            </radialGradient>
        </defs>

        {/* Give & Take Lines */}
        <path d="M 310,300 Q 400,280 490,300" fill="none" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" />
        <path d="M 490,320 Q 400,340 310,320" fill="none" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" />
        <text x="400" y="315" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="bold">수수작용</text>

        {/* Origin Lines */}
        <line x1="360" y1="145" x2="280" y2="260" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" />
        <line x1="440" y1="145" x2="520" y2="260" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" />

        {/* Union Lines */}
        <line x1="280" y1="340" x2="360" y2="425" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" />
        <line x1="520" y1="340" x2="440" y2="425" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" />

    </svg>
);

const FourPositionFoundation = () => (
    <svg viewBox="0 0 800 500" className="w-full h-full p-4">
        {/* Center */}
        <g transform="translate(400, 250)">
            <circle cx="0" cy="0" r="150" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="10,5" />
        </g>

        {/* Top: God */}
        <g transform="translate(400, 100)">
            <circle cx="0" cy="0" r="40" fill="#f59e0b" />
            <text x="0" y="5" textAnchor="middle" fill="white" fontWeight="bold">하나님</text>
        </g>

        {/* Left: Husband */}
        <g transform="translate(250, 250)">
            <circle cx="0" cy="0" r="35" fill="#3b82f6" />
            <text x="0" y="5" textAnchor="middle" fill="white" fontWeight="bold">남편</text>
        </g>

        {/* Right: Wife */}
        <g transform="translate(550, 250)">
            <circle cx="0" cy="0" r="35" fill="#ec4899" />
            <text x="0" y="5" textAnchor="middle" fill="white" fontWeight="bold">아내</text>
        </g>

        {/* Bottom: Children */}
        <g transform="translate(400, 400)">
            <circle cx="0" cy="0" r="35" fill="#22c55e" />
            <text x="0" y="5" textAnchor="middle" fill="white" fontWeight="bold">자녀</text>
        </g>

        {/* Connection Lines */}
        <path d="M 400,140 L 285,250" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 400,140 L 515,250" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 285,250 L 400,400" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 515,250 L 400,400" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 285,250 L 515,250" stroke="#94a3b8" strokeWidth="2" />

        <text x="400" y="260" textAnchor="middle" fill="#64748b" fontWeight="bold">4위기대</text>
    </svg>
);

export default function DiagramsPage() {
    const [activeTab, setActiveTab] = useState<'creation' | 'fourPosition' | 'history'>('creation');

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">원리 도해 (Interactive Guide)</h1>

                <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                    {/* Tabs */}
                    <div className="flex border-b border-gray-200">
                        <button
                            onClick={() => setActiveTab('creation')}
                            className={`flex-1 py-4 text-center font-medium transition-colors ${activeTab === 'creation'
                                    ? 'bg-blue-50 text-primary border-b-2 border-primary'
                                    : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            창조원리 (수수작용)
                        </button>
                        <button
                            onClick={() => setActiveTab('fourPosition')}
                            className={`flex-1 py-4 text-center font-medium transition-colors ${activeTab === 'fourPosition'
                                    ? 'bg-blue-50 text-primary border-b-2 border-primary'
                                    : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            4위기대
                        </button>
                        <button
                            onClick={() => setActiveTab('history')}
                            className={`flex-1 py-4 text-center font-medium transition-colors ${activeTab === 'history'
                                    ? 'bg-blue-50 text-primary border-b-2 border-primary'
                                    : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            섭리역사 도표
                        </button>
                    </div>

                    {/* Diagram Display Area */}
                    <div className="aspect-[16/9] bg-white relative">
                        {activeTab === 'creation' && <CreationPrinciple />}
                        {activeTab === 'fourPosition' && <FourPositionFoundation />}
                        {activeTab === 'history' && (
                            <div className="flex items-center justify-center h-full text-gray-400">
                                <div className="text-center">
                                    <p className="text-lg">섭리역사 연표 준비중...</p>
                                    <p className="text-sm">타임라인 데이터 시각화 컴포넌트가 로드됩니다.</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="p-6 bg-gray-50 border-t border-gray-200">
                        <h3 className="font-bold text-lg mb-2 text-gray-900">
                            {activeTab === 'creation' && '수수작용 (Give and Take Action)'}
                            {activeTab === 'fourPosition' && '4위기대 (Four Position Foundation)'}
                            {activeTab === 'history' && '복귀섭리역사 (Providential History)'}
                        </h3>
                        <p className="text-gray-600">
                            {activeTab === 'creation' && '모든 존재는 주체와 대상의 관계를 맺고 주고 받는 작용을 통해 존재하고 번식하며 발전합니다.'}
                            {activeTab === 'fourPosition' && '하나님을 중심으로 남편과 아내가 하나되어 자녀를 번식함으로써 이루어지는 창조목적의 완성 터전입니다.'}
                            {activeTab === 'history' && '타락 이후 메시아를 맞이하기 위한 탕감복귀 섭리역사의 주요 흐름을 보여줍니다.'}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
