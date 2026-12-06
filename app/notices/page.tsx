
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  CalendarDays,
  Eye,
  FileText,
  Plus,
} from "lucide-react";
import { getNotices } from "@/lib/notices";

export default async function NoticesPage() {
  const notices = await getNotices();

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <Link
        href="/"
        className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
      >
        <ArrowLeft size={16} />
        메인으로 돌아가기
      </Link>

      <section className="overflow-hidden rounded-3xl bg-slate-950 px-7 py-10 text-white sm:px-10 sm:py-12">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-200">
              <Bell size={14} />
              COMMUNITY
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              공지사항
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              Workspace의 새로운 소식과 안내사항을 확인해 봐.
            </p>
          </div>

          <Link
            href="/notices/new"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            <Plus size={17} />
            새 글 작성
          </Link>
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold tracking-widest text-blue-600">
              NOTICE BOARD
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">
              전체 공지
            </h2>
          </div>

          <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-500">
            {notices.length} POSTS
          </span>
        </div>

        {notices.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white text-center">
            <FileText size={40} className="text-slate-300" />
            <h3 className="mt-5 font-bold text-slate-800">
              등록된 공지사항이 없어.
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              첫 번째 공지사항을 작성해 봐.
            </p>
            <Link
              href="/notices/new"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Plus size={16} />
              공지 작성하기
            </Link>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <ul className="divide-y divide-slate-100">
              {notices.map((notice) => (
                <li key={notice.id}>
                  <Link
                    href={`/notices/${notice.id}`}
                    className="group flex flex-col gap-4 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between sm:px-7"
                  >
                    <div className="flex min-w-0 items-start gap-4">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                        <Bell size={20} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-bold text-slate-900 transition group-hover:text-blue-600">
                          {notice.title}
                        </h3>

                        <p className="mt-2 text-xs text-slate-500">
                          작성자: {notice.author}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <CalendarDays size={13} />
                            {notice.createdAt}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Eye size={13} />
                            조회수 {notice.views}
                          </span>
                        </div>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="hidden shrink-0 text-slate-300 transition group-hover:text-blue-600 sm:block"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
