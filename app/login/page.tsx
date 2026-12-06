
import Link from "next/link";
import {
  ArrowRight,
  LockKeyhole,
  Mail,
  LogIn,
  AlertCircle,
} from "lucide-react";
import { loginAction } from "@/lib/actions";
import { SubmitButton } from "@/components/SubmitButton";

type Props = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: Props) {
  const { error } = await searchParams;

  return (
    <main className="flex min-h-[75vh] items-center justify-center px-5 py-12 sm:px-8">
      <section className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-slate-950 px-8 py-9 text-white">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-600">
            <LogIn size={25} />
          </div>

          <p className="mt-6 text-xs font-bold tracking-widest text-blue-300">
            WELCOME BACK
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            로그인
          </h1>

          <p className="mt-3 text-sm text-slate-300">
            계정에 로그인하고 서비스를 이용해 봐.
          </p>
        </div>

        <form action={loginAction} className="space-y-5 p-8">
          {error === "1" && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <p>이메일 또는 비밀번호가 올바르지 않습니다.</p>
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"
            >
              <Mail size={16} className="text-blue-600" />
              이메일
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="example@email.com"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"
            >
              <LockKeyhole size={16} className="text-blue-600" />
              비밀번호
            </label>

            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              placeholder="비밀번호를 입력해 줘."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />
          </div>

          <SubmitButton label="로그인" />

          <div className="border-t border-slate-100 pt-5 text-center text-sm text-slate-500">
            아직 계정이 없어?
            <Link
              href="/register"
              className="ml-2 inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700"
            >
              회원가입
              <ArrowRight size={14} />
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
