
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Bell,
  CalendarDays,
  Eye,
  UserRound,
} from "lucide-react";
import { getNotice, increaseNoticeViews } from "@/lib/notices";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function NoticeDetailPage({ params }: Props) {
  const { id } = await params;
  const notice = await getNotice(id);

  if (!notice) notFound();

  // 메모리 기반 실습용 조회수 증가
  await increaseNoticeViews(id);

  return (
    <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <Link
        href="/notices"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
      >
        <ArrowLeft size={16} />
        공지사항 목록으로
      </Link>

      <article className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <header className="bg-slate-950 px-7 py-9 text-white sm:px-10 sm:py-11">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-200">
            <Bell size={14} />
            NOTICE
          </div>

          <h1 className="mt-6 break-words text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            {notice.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2">
              <UserRound size={15} />
              {notice.author}
            </span>

            <span className="inline-flex items-center gap-2">
              <CalendarDays size={15} />
              {notice.createdAt}
            </span>

            <span className="inline-flex items-center gap-2">
              <Eye size={15} />
              조회수 {notice.views + 1}
            </span>
          </div>
        </header>

        <div className="min-h-80 px-7 py-9 sm:px-10 sm:py-12">
          <div className="mb-6 text-xs font-bold tracking-widest text-blue-600">
            CONTENT
          </div>

          <div className="whitespace-pre-wrap break-words text-base leading-8 text-slate-700">
            {notice.content}
          </div>
        </div>

        <footer className="border-t border-slate-100 bg-slate-50 px-7 py-5 sm:px-10">
          <Link
            href="/notices"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-100"
          >
            <ArrowLeft size={16} />
            목록으로 돌아가기
          </Link>
        </footer>
      </article>
    </main>
  );
}
