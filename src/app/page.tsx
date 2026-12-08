// OPIC Bank 홈 — 6메뉴 라이브러리 카드 구조로 소프트 롤백(v4)
import Link from 'next/link';
import type { Metadata } from 'next';
import { withSeo } from '@/lib/seo/with-seo';
import {
  HelpCircle,
  ListChecks,
  MessageSquareQuote,
  Search,
  Award,
  NotebookPen,
  Target,
  Lightbulb,
  ClipboardList,
} from 'lucide-react';
import { deepGuides } from '@/data/deep-guides';

const prepSteps = [
  {
    href: '/guide',
    title: '시험 구조부터 이해하기',
    desc: '서베이, 난이도 설정, 콤보 질문, 롤플레이가 어떤 순서로 나오는지 알면 무엇을 준비해야 할지 보여요. 입문 가이드 3편을 순서대로 읽으면 10분이면 충분해요.',
    cta: '입문 가이드 읽기',
  },
  {
    href: '/survey',
    title: '서베이로 시험 범위 정하기',
    desc: '목표 등급과 성향을 고르면 출제 범위를 줄이는 서베이 조합과 먼저 준비할 주제를 추천해요. 그 조합으로 연습할 GPT 프롬프트도 함께 받을 수 있어요.',
    cta: '서베이 추천 받기',
  },
  {
    href: '/mp-worksheet',
    title: '주제별로 내 답변 구조 잡기',
    desc: '고른 주제마다 결론 → 이유·에피소드 → 감정 순서로 내 이야기를 정리해요. 정리한 뼈대에 질문·표현 라이브러리의 표현을 채우면 내 답변이 완성돼요.',
    cta: 'MP 워크시트 쓰기',
  },
];

export const metadata: Metadata = withSeo('/', {
  title: 'OPIC Bank(오픽뱅크) — 오픽 표현·질문 검색',
  description:
    '오픽뱅크(OPIC Bank)는 오픽 예상 질문·모범답안·표현을 한곳에 모아둔 사이트입니다. 오픽이 처음이라면 입문 가이드부터, 준비 중이라면 서베이 추천·질문·표현 라이브러리에서 필요한 것만 바로 찾아보세요.',
});

const menus = [
  {
    href: '/guide',
    icon: HelpCircle,
    title: '오픽이 처음이라면?',
    desc: '시험 구조와 등급 체계를 5분 만에 이해하기',
  },
  {
    href: '/survey',
    icon: ListChecks,
    title: '서베이 추천',
    desc: '목표 등급·성향에 맞는 조합 추천 + 맞춤 GPT 학습 프롬프트까지 받기',
  },
  {
    href: '/questions',
    icon: MessageSquareQuote,
    title: '질문 라이브러리',
    desc: '콤보·돌발·롤플레이 예상 질문 모아보기',
  },
  {
    href: '/expressions',
    icon: Search,
    title: '표현 라이브러리',
    desc: '주제별 표현, 필러, 만능 패턴 검색',
  },
  {
    href: '/tips',
    icon: Lightbulb,
    title: '오픽 TIP',
    desc: '답변 구조부터 서베이 전략까지 실전 팁',
  },
  {
    href: '/grade',
    icon: Award,
    title: 'AL·IH 표현집',
    desc: '고득점 표현·문장 패턴 모음',
  },
  {
    href: '/mp-worksheet',
    icon: ClipboardList,
    title: 'MP 워크시트',
    desc: '답변을 MP→이유→감정 구조로 정리하기',
  },
  {
    href: '/notes',
    icon: NotebookPen,
    title: '나만의 노트',
    desc: '저장한 표현·질문 모아보기',
  },
];

export default function Home() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[420px] opacity-80 blur-3xl saturate-150"
        style={{
          background:
            'radial-gradient(ellipse 55% 50% at 15% 20%, #f5e9d4 0%, transparent 55%), radial-gradient(ellipse 55% 55% at 50% 5%, #b9b9f9 0%, transparent 60%), radial-gradient(ellipse 60% 55% at 85% 20%, #665efd 0%, transparent 55%), radial-gradient(ellipse 45% 40% at 98% 45%, #ea2261 0%, transparent 50%)',
        }}
      />
      <div className="mx-auto max-w-5xl px-5 pb-20 pt-16 text-center sm:pt-24">
        <p className="mx-auto mb-5 w-fit rounded-full bg-primary-subdued/40 px-4 py-1 text-[12px] font-medium tracking-wide text-primary-press">
          OPIC Bank
        </p>
        <h1 className="mx-auto max-w-2xl text-[40px] leading-[1.1] tracking-[-0.03em] text-foreground sm:text-[52px]">
          모든 오픽을 한곳에서
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[15px] font-medium uppercase tracking-[0.08em] text-primary-press">
          Find What You Need. Speak Naturally.
        </p>
        <p className="mx-auto mt-5 max-w-md text-[17px] font-normal text-secondary-foreground">
          목표 등급 하나만 고르면, 나에게 맞는 학습 경로를 추천해 드려요.
        </p>

        <Link
          href="/survey"
          className="mx-auto mt-8 flex w-fit items-center gap-2 rounded-full bg-primary px-7 py-4 text-[17px] font-medium text-primary-foreground shadow-[0_8px_20px_rgba(83,58,253,0.22)] transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(83,58,253,0.3)] active:translate-y-0 active:scale-[0.98] active:duration-100"
        >
          <Target className="size-[18px]" strokeWidth={2} />
          오늘 공부 시작
        </Link>

        <div className="mt-16">
          <p className="text-[13px] text-muted-foreground">더 둘러보기</p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {menus.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="rounded-xl border border-border bg-card p-4 text-left transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_8px_24px_rgba(0,55,112,0.08)] active:translate-y-0 active:scale-[0.98] active:duration-100"
              >
                <m.icon className="size-5 text-primary" />
                <p className="mt-3 text-[15px]">{m.title}</p>
                <p className="mt-1 text-[12px] text-muted-foreground">{m.desc}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-20 max-w-3xl text-left">
          <h2 className="text-[24px] tracking-tight">오픽 뱅크로 준비하는 순서</h2>
          <p className="mt-2 text-[15px] text-secondary-foreground">
            오픽은 서베이로 시험 범위를 직접 고르고, 고른 주제를 내 경험으로 말하는 시험이에요.
            그래서 표현을 많이 외우기 전에 범위를 정하고 답변 구조를 잡는 것이 먼저예요.
          </p>
          <ol className="mt-8 flex flex-col gap-6">
            {prepSteps.map((s, i) => (
              <li key={s.href} className="flex gap-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-[13px] font-medium text-primary-foreground">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[16px] font-medium">{s.title}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">{s.desc}</p>
                  <Link
                    href={s.href}
                    className="mt-1.5 inline-block text-[14px] text-primary hover:underline"
                  >
                    {s.cta} →
                  </Link>
                </div>
              </li>
            ))}
          </ol>

          <h2 className="mt-16 text-[24px] tracking-tight">심화 가이드</h2>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {deepGuides.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
              >
                <p className="text-[15px]">{g.title}</p>
                <p className="mt-1 text-[12px] text-muted-foreground">{g.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
