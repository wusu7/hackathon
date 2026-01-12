'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image'; // Assuming next/image is available and configured

// Helper function to slugify for potential future use or simpler IDs
const slugify = (text: string) => {
  return text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 text-gray-800 font-sans">
      {/* Header (Optional, but common in corporate sites) */}
      <header className="sticky top-0 z-50 bg-white shadow-sm py-4 px-8 flex justify-between items-center">
        <div className="flex items-center">
          {/* Placeholder for a logo, similar to AWS */}
          <div className="w-8 h-8 bg-blue-600 rounded-lg mr-2"></div>
          <span className="text-xl font-bold text-gray-900">Link-AI</span>
        </div>
        <nav className="hidden md:block">
          <ul className="flex space-x-6">
            <li><a href="#team-intro" className="text-gray-600 hover:text-blue-600 font-medium">팀 소개</a></li>
            <li><a href="#features" className="text-gray-600 hover:text-blue-600 font-medium">서비스 소개</a></li>
            <li><a href="#business-model" className="text-gray-600 hover:text-blue-600 font-medium">비즈니스 모델</a></li>
            <li><a href="#our-story" className="text-gray-600 hover:text-blue-600 font-medium">우리의 스토리</a></li>
            <li><a href="#vision-mission" className="text-gray-600 hover:text-blue-600 font-medium">비전 & 미션</a></li>
            <li><a href="#contact" className="text-gray-600 hover:text-blue-600 font-medium">연락처</a></li>
          </ul>
        </nav>
        <button className="hidden md:block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-full shadow-md transition duration-300">
          지금 시작하기
        </button>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative flex items-center justify-center h-screen bg-gradient-to-r from-blue-100 to-white py-20 px-4 sm:px-6 lg:px-8 text-center" id="hero">
          <div className="max-w-4xl z-10">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
              정보를 <span className="text-blue-600">저장하는 시대</span>에서,<br className="hidden sm:inline"/> 지식을 <span className="text-blue-600">축적하는 시대</span>로
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 mb-10">
              Link-AI Team: 지식 노동자들이 매일 마주하는 문제를 해결하기 위해 모인 팀
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full text-lg shadow-lg transform hover:scale-105 transition duration-300">
              Link-AI 시작하기
            </button>
          </div>
          {/* Placeholder for a subtle background illustration */}
          <div className="absolute inset-0 z-0 opacity-20">
            <Image src="/globe.svg" alt="Background Globe" layout="fill" objectFit="cover" className="select-none pointer-events-none" />
          </div>
        </section>

        {/* Team Introduction Section */}
        <section className="py-20 bg-blue-50 px-4 sm:px-6 lg:px-8" id="team-intro">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-12">팀 소개</h2>
            <div className="max-w-3xl mx-auto mb-10">
              <h3 className="text-2xl font-semibold text-blue-600 mb-4">Link-AI Team</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                우리는 지식 노동자들이 매일 마주하는 문제를 직접 경험하고, 이를 해결하기 위해 모인 팀입니다. 메신저에서 공유되는 수많은 링크가 대화 속에 묻혀버리고, 필요한 순간에 찾지 못하는 경험. 이 문제의 본질은 '저장'이 아니라 '재발견'에 있다는 것을 깨달았습니다.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: '문제 인식', description: '실사용자 관점의 문제 인식과 솔루션 설계' },
                { title: 'AI 기술', description: 'AI 기반 시멘틱 검색 및 자동 정리 기술력' },
                { title: '통합 경험', description: '메신저 생태계와의 원활한 통합 경험' },
                { title: 'UX 철학', description: 'Zero-Effort UX 설계 철학' },
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
                  <h4 className="text-xl font-bold text-blue-600 mb-3">{item.title}</h4>
                  <p className="text-gray-700">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Problem Description & Chat UI Section */}
        <section className="py-20 bg-gray-100 px-4 sm:px-6 lg:px-8" id="problem-chat">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">우리가 해결하는 문제</h2>
            <div className="flex flex-col lg:flex-row items-center justify-center gap-16">
              <div className="lg:w-1/2">
                <h3 className="text-2xl font-semibold text-blue-600 mb-6">현대 지식 노동자의 일상</h3>
                <ul className="space-y-4 text-lg text-gray-700">
                  <li><span className="font-bold">❌</span> 카카오톡, 슬랙, 디스코드에서 하루 평균 20개 이상의 링크 공유</li>
                  <li><span className="font-bold">❌</span> 저장한 링크의 70%는 다시 찾지 못함</li>
                  <li><span className="font-bold">❌</span> "제목이 뭐였더라?", "누가 보냈더라?"로 시작하는 끝없는 검색</li>
                  <li><span className="font-bold">❌</span> 북마크/노션에 저장해도 정리 부담과 검색 실패의 반복</li>
                </ul>
                <h3 className="text-2xl font-semibold text-blue-600 mt-10 mb-6">문제의 본질</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  사람들은 제목이나 키워드를 기억하지 않습니다. <span className="font-bold">상황과 맥락을 기억합니다.</span><br/>
                  "회의 중 공유된 자료", "디자이너가 추천한 레퍼런스", "지난주 논의했던 가격 정책 관련 아티클"
                </p>
              </div>
              <div className="lg:w-1/2 bg-white rounded-xl shadow-2xl p-8 max-w-md">
                <div className="space-y-6">
                  <div className="flex justify-start">
                    <div className="bg-gray-200 text-gray-800 p-4 rounded-xl rounded-bl-none max-w-[80%] shadow-sm">
                      <p>"지난달 회의 때 누가 공유했던 그 자료... 어디 갔지?"</p>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-blue-100 text-blue-800 p-4 rounded-xl rounded-br-none max-w-[80%] shadow-sm">
                      <p>"링크-AI가 찾아드릴게요!"</p>
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-gray-200 text-gray-800 p-4 rounded-xl rounded-bl-none max-w-[80%] shadow-sm">
                      <p>"디자이너가 추천했던 포트폴리오 사이트 좀 다시 보내줘"</p>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-blue-100 text-blue-800 p-4 rounded-xl rounded-br-none max-w-[80%] shadow-sm">
                      <p>"Link-AI는 당신이 기억하는 방식으로 찾아드립니다."</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white px-4 sm:px-6 lg:px-8" id="features">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-16">핵심 기능</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {[
                {
                  icon: '🔗',
                  title: 'Zero-Effort 링크 수집',
                  description: '카카오톡(나와의 채팅/그룹방) 자동 수집, 슬랙/디스코드 채널 연동, 공유자, 채널, 시간 메타데이터 자동 저장',
                },
                {
                  icon: '🧠',
                  title: 'AI 자동 정리 엔진',
                  description: '3줄 핵심 요약, 제목 및 키워드 자동 생성, 자동 태깅 및 폴더 추천, 공유 맥락 요약',
                },
                {
                  icon: '🔍',
                  title: '시멘틱 검색 (차별화 핵심)',
                  description: '자연어 질의 지원, 의미 유사도 기반 랭킹, 필터 결합, 원문+요약+맥락+메타데이터 통합 검색',
                },
                {
                  icon: '⏳',
                  title: '영속 보존 (옵션)',
                  description: '원본 링크 삭제/비공개 전환 시에도 접근 가능, 저장 시점 콘텐츠 가공 저장',
                },
                {
                  icon: '📊',
                  title: '인사이트 대시보드',
                  description: '최근 저장/미열람 링크 관리, 히트맵 캘린더, 타임라인 로그, 주간 인사이트 리포트',
                },
              ].map((feature, index) => (
                <div key={index} className="bg-blue-50 rounded-xl p-8 shadow-md border border-blue-200 flex flex-col items-center text-center">
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-2xl font-bold text-blue-700 mb-3">{feature.title}</h3>
                  <p className="text-gray-700 text-lg leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dark CTA Banner */}
        <section className="bg-gray-900 text-white py-20 px-4 sm:px-6 lg:px-8" id="dark-cta">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-extrabold mb-6 leading-tight">
              Link-AI는 당신의 <span className="text-blue-400">Second Brain</span>입니다.
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              당신은 일상대로 링크를 공유하세요. AI가 알아서 요약하고, 분류하고, 연결합니다.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full text-lg shadow-lg transform hover:scale-105 transition duration-300">
              Second Brain 경험하기
            </button>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8" id="business-model">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-16">비즈니스 모델</h2>
            <h3 className="text-3xl font-semibold text-blue-700 mb-10">합리적인 구독형 플랜 (SaaS 모델)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  name: 'Free', price: '무료', features: ['최근 50개 링크', '기본 요약', '개인 사용'], target: '개인 사용자 진입', highlight: false
                },
                {
                  name: 'Plan 1', price: '₩3,900/월', features: ['최대 5인', '무제한 저장', '고급 요약', '광고 제거'], target: '소규모 팀', highlight: false
                },
                {
                  name: 'Plan 2', price: '₩5,900/월', features: ['최대 30인', '무제한 저장', '고급 요약', '광고 제거'], target: '중규모 팀', highlight: true
                },
                {
                  name: 'Plan 3', price: '₩11,900/월', features: ['최대 100인', '무제한 저장', '고급 요약', '분석 리포트'], target: '조직/기업', highlight: false
                },
              ].map((plan, index) => (
                <div key={index} className={`bg-white rounded-xl shadow-lg p-8 flex flex-col border-2 ${plan.highlight ? 'border-blue-600' : 'border-gray-200'}`}>
                  {plan.highlight && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">BEST</span>
                  )}
                  <h4 className="text-2xl font-bold text-gray-900 mb-4">{plan.name}</h4>
                  <p className="text-4xl font-extrabold text-blue-600 mb-6">{plan.price}</p>
                  <ul className="text-gray-700 text-left space-y-2 flex-grow mb-6">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center">
                        <svg className="w-5 h-5 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <p className="text-gray-500 text-sm mb-6">{plan.target}</p>
                  <button className={`mt-auto w-full py-3 px-6 rounded-full font-semibold text-lg transition duration-300 ${plan.highlight ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}>
                    플랜 선택
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-16">
              <h3 className="text-2xl font-semibold text-blue-700 mb-6">주요 시장 및 성장 전략</h3>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed mb-10">
                Link-AI는 개인 지식관리/링크 아카이빙 시장에 진입하여 AI 기반 생산형 SaaS 시장으로 확장, 장기적으로는 팀/조직 지식 자산화(B2B Knowledge Management)를 목표로 합니다.
              </p>
              <h4 className="text-xl font-bold text-gray-900 mb-8">성장 3단계 전략</h4>
              <div className="relative flex flex-col items-center">
                {/* Connector lines for timeline */}
                <div className="absolute top-0 bottom-0 left-1/2 transform -translate-x-1/2 w-0.5 bg-blue-200 hidden lg:block"></div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-y-12 lg:gap-y-0 lg:gap-x-12 max-w-6xl w-full">
                  {[
                    { phase: 'Phase 1', duration: '0~6개월', title: '개인 리텐션 강화', description: 'Seamless 수집 경험 최적화, 시멘틱 검색 정교화, 재열람률 30% 이상 달성' },
                    { phase: 'Phase 2', duration: '6~18개월', title: '팀 지식 허브', description: '팀 위키 자동 구축 기능, 협업툴 연동 확대(Notion, Jira 등), 유료 전환율 15% 목표' },
                    { phase: 'Phase 3', duration: '18개월~', title: '지식 활용 플랫폼', description: '인사이트/리포트 고도화, 개인화 큐레이션, Enterprise 진출' },
                  ].map((item, index) => (
                    <div key={index} className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-md border border-gray-200 relative lg:col-span-1">
                      <div className="absolute -top-6 bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold">
                        {index + 1}
                      </div>
                      <h5 className="text-xl font-bold text-blue-600 mt-8 mb-2">{item.phase}</h5>
                      <p className="text-sm text-gray-500 mb-4">{item.duration}</p>
                      <h6 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h6>
                      <p className="text-gray-700">{item.description}</p>
                      {/* Upward arrow icon placeholder */}
                      <div className="mt-4 text-blue-400">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7l4-4m0 0l4 4m-4-4v18"></path></svg>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission Section */}
        <section className="py-20 bg-gradient-to-r from-white to-blue-50 px-4 sm:px-6 lg:px-8" id="vision-mission">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-16">비전 & 미션</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-white rounded-xl shadow-lg p-8 border border-blue-200">
                <h3 className="text-3xl font-bold text-blue-700 mb-6">비전 (Vision)</h3>
                <p className="text-xl italic text-gray-800 mb-6">
                  "정보를 저장하는 시대에서, <span className="font-bold">지식을 축적하는 시대</span>로"
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Link-AI는 개인의 링크 보관함에서 시작해 팀과 조직의 Knowledge Asset으로 확장됩니다. 우리는 정보가 단순히 저장되는 것을 넘어, 살아있는 지식으로 순환하며 가치를 만들어내는 생태계를 구축합니다.
                </p>
                <ul className="text-lg text-gray-700 space-y-2 text-left px-4">
                  <li><span className="font-bold text-blue-600">개인</span>: Second Brain (두 번째 기억 장치)</li>
                  <li><span className="font-bold text-blue-600">팀</span>: 자동 생성되는 지식 위키</li>
                  <li><span className="font-bold text-blue-600">조직</span>: 의사결정을 돕는 인사이트 자산</li>
                </ul>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-8 border border-blue-200">
                <h3 className="text-3xl font-bold text-blue-700 mb-6">미션 (Mission)</h3>
                <p className="text-xl italic text-gray-800 mb-6">
                  "사람들이 수집한 정보가 <span className="font-bold">다시 읽히고, 다시 쓰이도록</span> 만든다"
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  우리는 사용자가 의식적으로 정리하지 않아도 정보가 스스로 요약되고, 연결되며, 기억되게 합니다. 정리는 Link-AI가 하고, 당신은 활용만 하세요.
                </p>
                <ul className="text-lg text-gray-700 space-y-2 text-left px-4">
                  <li>메신저에서 공유되는 모든 링크가 자산이 되고</li>
                  <li>AI가 맥락을 이해하여 지식으로 전환하며</li>
                  <li>시멘틱 검색이 필요한 순간 재발견을 가능하게 합니다</li>
                </ul>
              </div>
            </div>
            <div className="mt-16">
                <h3 className="text-3xl font-bold text-blue-700 mb-8">핵심 가치 (Core Values)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { title: 'Zero-Effort First', description: '사용자의 추가 행동을 요구하지 않습니다. 일상적인 메신저 사용이 곧 데이터 축적입니다.' },
                        { title: 'AI는 뒤에서 일한다', description: '복잡한 기술은 숨기고 결과만 보여줍니다. 사용자는 "어떻게"가 아닌 "무엇"에 집중합니다.' },
                        { title: '맥락이 곧 가치다', description: '단순 저장이 아닌 상황·의도·배경 보존. 연결된 정보가 지식이 됩니다.' },
                        { title: '조용히 일 잘하는 파트너', description: '과시하지 않지만 확실한 가치 제공. 똑똑하지만 사람 중심의 경험.' },
                    ].map((value, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                            <h4 className="text-xl font-bold text-blue-600 mb-3">{value.title}</h4>
                            <p className="text-gray-700 text-md">{value.description}</p>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 bg-gray-100 px-4 sm:px-6 lg:px-8" id="contact">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-12">문의하기</h2>
            <p className="text-xl text-gray-700 mb-8">
              궁금한 점이 있으시다면 언제든지 연락 주세요!
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8">
              <div className="flex items-center text-lg text-gray-800">
                <Image src="/file.svg" alt="Website Icon" width={24} height={24} className="mr-2" />
                <span>웹사이트: <a href="[링크]" className="text-blue-600 hover:underline">[링크]</a></span>
              </div>
              <div className="flex items-center text-lg text-gray-800">
                <Image src="/vercel.svg" alt="Email Icon" width={24} height={24} className="mr-2" /> {/* Using vercel.svg as a placeholder icon */}
                <span>이메일: <a href="mailto:contact@link-ai.com" className="text-blue-600 hover:underline">contact@link-ai.com</a></span>
              </div>
            </div>
            <p className="mt-12 text-gray-600 text-lg">
              <strong>Link-AI Team</strong><br/>Zero-Effort로 시작하는 지식 혁명
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10 px-4 sm:px-6 lg:px-8 text-center">
        <p>&copy; 2024 Link-AI Team. All rights reserved.</p>
      </footer>
    </div>
  );
}
