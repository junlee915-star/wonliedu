import Link from "next/link";
import { Sparkles, GraduationCap, ArrowRight, Globe, Heart, ClipboardCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-blue-900">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/50 via-blue-900/20 to-blue-900/90 mix-blend-multiply"></div>
          {/* Abstract animated background shapes could go here */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=3000&auto=format&fit=crop')] bg-cover bg-center opacity-40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center rounded-full px-4 py-1.5 border border-white/30 bg-white/10 backdrop-blur-md text-white font-medium mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <Globe className="w-4 h-4 mr-2 text-blue-300" />
            <span className="text-sm">Global Peace Federation</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
            하나님 아래<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">
              인류 한 가족
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto mb-12 font-light leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            서로 다른 우리가 하나되어 평화로운 세상을 만드는 꿈.<br />
            참된 사랑과 진리의 말씀으로 시작됩니다.
          </p>

          <div className="flex flex-col lg:flex-row items-center justify-center gap-6 animate-in fade-in zoom-in duration-1000 delay-300">
            {/* Option 1: Path to Happiness */}
            <Link
              href="/lectures/intro"
              className="group relative w-full lg:w-72 overflow-hidden rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-8 hover:bg-white/20 transition-all duration-300 hover:scale-[1.02] text-left"
            >
              <div className="absolute top-0 right-0 p-6 opacity-20 transition-transform group-hover:scale-110 group-hover:rotate-12 duration-500">
                <Sparkles className="text-yellow-400 w-24 h-24" />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center mb-4 shadow-lg group-hover:shadow-yellow-500/30 transition-shadow">
                  <Sparkles className="text-white w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">처음 오셨나요?</h3>
                <p className="text-blue-100 text-sm mb-6 h-10">
                  쉽고 재미있는 이야기로 배우는<br /> 행복의 길 바로가기
                </p>
                <div className="flex items-center text-yellow-300 font-bold text-sm group-hover:translate-x-1 transition-transform">
                  시작하기 <ArrowRight className="ml-1 w-4 h-4" />
                </div>
              </div>
            </Link>

            {/* Option 2: Wonli Academy */}
            <Link
              href="/lectures/academy"
              className="group relative w-full lg:w-72 overflow-hidden rounded-2xl bg-gradient-to-bl from-blue-600/30 to-blue-900/30 backdrop-blur-md border border-white/20 p-8 hover:bg-blue-800/40 transition-all duration-300 hover:scale-[1.02] text-left"
            >
              <div className="absolute top-0 right-0 p-6 opacity-20 transition-transform group-hover:scale-110 group-hover:-rotate-12 duration-500">
                <GraduationCap className="text-blue-300 w-24 h-24" />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center mb-4 shadow-lg group-hover:shadow-blue-500/30 transition-shadow">
                  <GraduationCap className="text-white w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">원리 공부하기</h3>
                <p className="text-blue-100 text-sm mb-6 h-10">
                  체계적이고 깊이 있는 진리 탐구<br /> 원리 아카데미 바로가기
                </p>
                <div className="flex items-center text-blue-300 font-bold text-sm group-hover:translate-x-1 transition-transform">
                  입장하기 <ArrowRight className="ml-1 w-4 h-4" />
                </div>
              </div>
            </Link>

            {/* Option 3: Blessing */}
            <Link
              href="/blessing"
              className="group relative w-full lg:w-72 overflow-hidden rounded-2xl bg-gradient-to-bl from-rose-500/30 to-rose-900/30 backdrop-blur-md border border-white/20 p-8 hover:bg-rose-800/40 transition-all duration-300 hover:scale-[1.02] text-left"
            >
              <div className="absolute top-0 right-0 p-6 opacity-20 transition-transform group-hover:scale-110 group-hover:-rotate-12 duration-500">
                <Heart className="text-rose-300 w-24 h-24" />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center mb-4 shadow-lg group-hover:shadow-rose-500/30 transition-shadow">
                  <Heart className="text-white w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">축복을 준비하시나요?</h3>
                <p className="text-blue-100 text-sm mb-6 h-10">
                  축복의 의미부터 준비사항까지<br /> 축복 안내 바로가기
                </p>
                <div className="flex items-center text-rose-300 font-bold text-sm group-hover:translate-x-1 transition-transform">
                  알아보기 <ArrowRight className="ml-1 w-4 h-4" />
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center p-1">
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-scroll-down"></div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-primary font-semibold tracking-wide uppercase mb-4">Vision & Mission</h2>
            <h3 className="text-4xl font-bold text-gray-900 mb-6">평화를 이루는 참사랑의 실천</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              우리는 국경과 인종, 종교를 넘어 하나님을 중심한 하나의 대가족 사회를 지향합니다.<br />
              서로를 위하는 참사랑의 삶을 통해 영구한 평화세계를 만들어갑니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100">
              <div className="w-16 h-16 mx-auto bg-rose-100 rounded-full flex items-center justify-center mb-6">
                <Heart className="text-rose-600 w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">위하는 삶</h4>
              <p className="text-gray-600 leading-relaxed">
                자신보다는 남을, 개인보다는 전체를 먼저 생각하는 '위하는 삶'의 가치를 실천합니다.
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100">
              <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Globe className="text-blue-600 w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">국제 평화 운동</h4>
              <p className="text-gray-600 leading-relaxed">
                세계 지도자들과 함께 갈등과 분쟁을 해결하고 진정한 평화 정착을 위해 노력합니다.
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100">
              <div className="w-16 h-16 mx-auto bg-yellow-100 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="text-yellow-600 w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">참가정 운동</h4>
              <p className="text-gray-600 leading-relaxed">
                건강한 가정이 건강한 사회와 국가의 기초임을 알리고, 참가정의 가치를 확산합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Blessing Section */}
      <section className="py-24 bg-gradient-to-br from-rose-50 via-white to-blue-50 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center rounded-full px-4 py-1.5 border border-rose-200 bg-rose-50 text-rose-600 font-medium mb-6">
                <Heart className="w-4 h-4 mr-2" />
                <span className="text-sm">가정연합 축복결혼</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                축복을 준비하고 계신가요?
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                축복의 의미를 알아보고, 필요한 교육과정과 준비사항을 체크리스트로
                하나씩 완료해가세요. 로그인하면 나의 준비 현황이 저장됩니다.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/blessing"
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-primary text-white font-bold rounded-xl hover:bg-blue-800 transition-all shadow-md hover:shadow-lg"
                >
                  축복 안내 보기 <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
                <Link
                  href="/blessing/prepare"
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-white border-2 border-primary/20 text-primary font-bold rounded-xl hover:bg-blue-50 transition-all"
                >
                  준비 체크리스트 <ClipboardCheck className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <Sparkles className="text-rose-500 mb-3" size={24} />
                <p className="font-bold text-gray-900 text-sm">축복의 의미</p>
                <p className="text-xs text-gray-500 mt-1">참사랑과 참가정 이해하기</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <GraduationCap className="text-blue-500 mb-3" size={24} />
                <p className="font-bold text-gray-900 text-sm">예비 교육과정</p>
                <p className="text-xs text-gray-500 mt-1">5개 강의로 배우는 축복</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <ClipboardCheck className="text-emerald-500 mb-3" size={24} />
                <p className="font-bold text-gray-900 text-sm">준비 체크리스트</p>
                <p className="text-xs text-gray-500 mt-1">상담·서약·서류 관리</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <Heart className="text-amber-500 mb-3" size={24} />
                <p className="font-bold text-gray-900 text-sm">진행률 확인</p>
                <p className="text-xs text-gray-500 mt-1">한눈에 보는 준비 현황</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-900/50"></div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-8">지금 바로 시작해보세요</h2>
          <p className="text-blue-100 mb-12 text-xl max-w-2xl mx-auto">
            인생의 목적과 가치를 찾아가는 소중한 여정, WonliEdu가 함께하겠습니다.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/lectures/intro"
              className="px-8 py-4 bg-white text-primary font-bold rounded-xl hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              행복의 길 시작하기
            </Link>
            <Link
              href="/login"
              className="px-8 py-4 bg-transparent border-2 border-white/30 text-white font-bold rounded-xl hover:bg-white/10 transition-all"
            >
              무료 회원가입
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
