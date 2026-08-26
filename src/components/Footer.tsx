import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Youtube, Instagram } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-primary text-white pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand Column */}
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <span className="text-secondary">Wonli</span>Edu
                        </h3>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            신뢰와 평화를 바탕으로<br />
                            참된 원리를 전하는<br />
                            온라인 교육 플랫폼입니다.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-secondary">바로가기</h4>
                        <ul className="space-y-2">
                            <li><Link href="/intro" className="text-gray-300 hover:text-white transition-colors">가정연합 소개</Link></li>
                            <li><Link href="/blessing" className="text-gray-300 hover:text-white transition-colors">축복 안내</Link></li>
                            <li><Link href="/blessing/prepare" className="text-gray-300 hover:text-white transition-colors">축복 준비 체크리스트</Link></li>
                            <li><Link href="/lectures/academy" className="text-gray-300 hover:text-white transition-colors">강의 목록</Link></li>
                            <li><Link href="/faq" className="text-gray-300 hover:text-white transition-colors">자주 묻는 질문</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-secondary">문의하기</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2 text-gray-300">
                                <Mail size={16} className="text-secondary" />
                                <span>support@wonliedu.com</span>
                            </li>
                            <li className="flex items-center gap-2 text-gray-300">
                                <Phone size={16} className="text-secondary" />
                                <span>02-1234-5678</span>
                            </li>
                            <li className="flex items-start gap-2 text-gray-300">
                                <MapPin size={16} className="text-secondary mt-1 min-w-[16px]" />
                                <span>서울시 용산구 청파로 123</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter / Social */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-secondary">소식 받기</h4>
                        <p className="text-gray-300 text-sm mb-4">새로운 강의 업데이트를 메일로 받아보세요.</p>
                        <div className="flex gap-2 mb-6">
                            <input
                                type="email"
                                placeholder="이메일 주소"
                                className="bg-blue-900 border border-blue-700 text-white px-3 py-2 rounded text-sm w-full focus:outline-none focus:border-secondary"
                            />
                            <button className="bg-secondary text-white px-3 py-2 rounded text-sm font-medium hover:bg-yellow-600 transition-colors">
                                구독
                            </button>
                        </div>
                        <div className="flex gap-4">
                            <a href="#" className="text-gray-300 hover:text-secondary transition-colors"><Youtube size={24} /></a>
                            <a href="#" className="text-gray-300 hover:text-secondary transition-colors"><Facebook size={24} /></a>
                            <a href="#" className="text-gray-300 hover:text-secondary transition-colors"><Instagram size={24} /></a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-blue-800 mt-12 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
                    <p>&copy; {new Date().getFullYear()} WonliEdu. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <Link href="/privacy" className="hover:text-white">개인정보처리방침</Link>
                        <Link href="/terms" className="hover:text-white">이용약관</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
