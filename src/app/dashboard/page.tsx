'use client';

import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);

export default function DashboardPage() {
    const data = {
        labels: ['개성완성', '가정완성', '주관성완성'],
        datasets: [
            {
                label: '나의 영적 성숙도',
                data: [85, 90, 75],
                backgroundColor: 'rgba(245, 158, 11, 0.2)',
                borderColor: '#f59e0b',
                borderWidth: 2,
            },
        ],
    };

    const options = {
        scales: {
            r: {
                angleLines: {
                    color: 'rgba(0, 0, 0, 0.1)',
                },
                suggestedMin: 0,
                suggestedMax: 100,
                ticks: {
                    stepSize: 20,
                },
            },
        },
        plugins: {
            legend: {
                display: false,
            },
        },
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">나의 학습 대시보드</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Spiritual Maturity Chart */}
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                            <span className="w-2 h-8 bg-secondary rounded mr-3"></span>
                            3대 축복 달성도 (영적 성숙도)
                        </h2>
                        <div className="max-w-md mx-auto aspect-square">
                            <Radar data={data} options={options} />
                        </div>
                        <div className="mt-6 text-center text-gray-600">
                            <p>개성완성: <span className="font-bold text-primary">85%</span></p>
                            <p>가정완성: <span className="font-bold text-primary">90%</span></p>
                            <p>주관성완성: <span className="font-bold text-primary">75%</span></p>
                        </div>
                    </div>

                    {/* Recent Activity & Stats */}
                    <div className="space-y-8">
                        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                <span className="w-2 h-8 bg-primary rounded mr-3"></span>
                                학습 현황
                            </h2>
                            <div className="grid grid-cols-3 gap-4 text-center">
                                <div className="p-4 bg-blue-50 rounded-lg">
                                    <p className="text-sm text-gray-600 mb-1">수강중</p>
                                    <p className="text-2xl font-bold text-primary">3</p>
                                </div>
                                <div className="p-4 bg-green-50 rounded-lg">
                                    <p className="text-sm text-gray-600 mb-1">완료</p>
                                    <p className="text-2xl font-bold text-green-600">12</p>
                                </div>
                                <div className="p-4 bg-yellow-50 rounded-lg">
                                    <p className="text-sm text-gray-600 mb-1">퀴즈 평균</p>
                                    <p className="text-2xl font-bold text-yellow-600">92점</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">최근 학습 내역</h2>
                            <ul className="space-y-4">
                                <li className="flex justify-between items-center pb-4 border-b border-gray-100">
                                    <div>
                                        <p className="font-medium text-gray-900">제1장 창조원리 - 2절</p>
                                        <p className="text-sm text-gray-500">2024.03.15 학습</p>
                                    </div>
                                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">완료</span>
                                </li>
                                <li className="flex justify-between items-center pb-4 border-b border-gray-100">
                                    <div>
                                        <p className="font-medium text-gray-900">제2강 통일사상의 역사관</p>
                                        <p className="text-sm text-gray-500">2024.03.14 학습</p>
                                    </div>
                                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">진행중</span>
                                </li>
                                <li className="flex justify-between items-center">
                                    <div>
                                        <p className="font-medium text-gray-900">참부모님의 생애 노정</p>
                                        <p className="text-sm text-gray-500">2024.03.10 학습</p>
                                    </div>
                                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">완료</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
