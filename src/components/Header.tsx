'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Sparkles, GraduationCap, Users, Heart } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

    const menuItems = [
        { name: '가정연합 소개', href: '/intro' },
        { name: '행복의 길', href: '/lectures/intro', icon: Sparkles },
        { name: '원리 아카데미', href: '/lectures/academy', icon: GraduationCap },
        { name: '축복 안내', href: '/blessing', icon: Heart },
        { name: '커뮤니티', href: '/community', icon: Users },
    ];

    const isActive = (path: string) => pathname === path;

    return (
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo area */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="flex items-center gap-2 group">
                            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-200">
                                WonliEdu
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-2">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`
                                        group inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                                        ${isActive(item.href)
                                            ? 'bg-blue-50 text-blue-600'
                                            : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50/50'}
                                    `}
                                >
                                    {Icon && <Icon size={16} className={`mr-2 group-hover:-translate-y-0.5 transition-transform duration-200 ${isActive(item.href) ? 'text-blue-600' : 'text-gray-400 group-hover:text-blue-500'}`} />}
                                    {item.name}
                                </Link>
                            )
                        })}
                    </nav>

                    {/* Desktop Auth Buttons */}
                    <div className="hidden md:flex items-center space-x-3">
                        <Link
                            href="/login"
                            className="text-gray-600 hover:text-blue-600 font-medium px-4 py-2 transition-colors text-sm"
                        >
                            로그인
                        </Link>
                        <Link
                            href="/login"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-bold text-sm shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
                        >
                            시작하기
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex md:hidden items-center">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-gray-600 hover:text-blue-600 focus:outline-none p-2 rounded-md hover:bg-blue-50 transition-colors"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-blue-50 absolute w-full shadow-xl animate-in slide-in-from-top-2 duration-200">
                    <div className="px-4 pt-4 pb-6 space-y-2">
                        {menuItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`
                                    block px-4 py-3 rounded-xl text-base font-medium transition-all
                                    ${isActive(item.href)
                                        ? 'bg-blue-50 text-blue-600 shadow-sm'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-blue-600'}
                                `}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <div className="flex items-center">
                                    {item.icon && <item.icon size={20} className="mr-3 opacity-70" />}
                                    {item.name}
                                </div>
                            </Link>
                        ))}
                        <div className="pt-4 mt-4 border-t border-gray-100 flex flex-col gap-3">
                            <Link
                                href="/login"
                                className="w-full flex items-center justify-center px-4 py-3 rounded-xl text-primary font-bold bg-blue-50 hover:bg-blue-100 transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                로그인
                            </Link>
                            <Link
                                href="/login"
                                className="w-full flex items-center justify-center px-4 py-3 rounded-xl text-white font-bold bg-primary hover:bg-blue-700 shadow-md transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                시작하기
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
