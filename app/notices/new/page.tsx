
import Link from "next/link";
import {
  ArrowLeft,
  Bell,
  FileText,
  PenLine,
  UserRound,
} from "lucide-react";
import { createNoticeAction } from "@/lib/actions";
import { SubmitButton } from "@/components/SubmitButton";

export default function NewNoticePage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <Link
        href="/notices"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
      >
        <ArrowLeft size={16} />
        공지사항으로 돌아가기
      </Link>

      <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-slate-950 px-7 py-9 text-white sm:px-10">
          <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-blue-600">
            <Bell size={24} />
          </div>

          <p className="text-xs font-bold tracking-widest text-blue-300">
            COMMUNITY
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            공지사항 작성
          </h1>

          <p className="mt-3 text-sm text-slate-300">
            새로운 소식과 중요한 안내사항을 작성해 봐.
          </p>
        </div>

        <form action={createNoticeAction} className="space-y-7 p-7 sm:p-10">
          <div>
            <label
              htmlFor="title"
              className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800"
            >
              <FileText size={16} className="text-blue-600" />
              제목
            </label>

            <input
              id="title"
              name="title"
              type="text"
              required
              placeholder="공지사항 제목을 입력해 줘."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />
          </div>

          <div>
            <label
              htmlFor="author"
              className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800"
            >
              <UserRound size={16} className="text-blue-600" />
              작성자
            </label>

            <input
              id="author"
              name="author"
              type="text"
              required
              placeholder="작성자 이름을 입력해 줘."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />
          </div>

          <div>
            <label
              htmlFor="content"
              className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800"
            >
              <PenLine size={16} className="text-blue-600" />
              내용
            </label>

            <textarea
              id="content"
              name="content"
              rows={10}
              required
              placeholder="공지사항 내용을 입력해 줘."
              className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
            <Link
              href="/notices"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              취소
            </Link>

            <SubmitButton label="공지사항 등록하기" />
          </div>
        </form>
      </div>
    </main>
  );
}
