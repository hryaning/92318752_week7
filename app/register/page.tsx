
import Link from "next/link";
import {
  ArrowRight,
  LockKeyhole,
  Mail,
  UserRound,
  AlertCircle,
} from "lucide-react";
import { registerAction } from "@/lib/actions";
import { SubmitButton } from "@/components/SubmitButton";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="flex min-h-[75vh] items-center justify-center px-5 py-12 sm:px-8">
      <section className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-slate-950 px-8 py-9 text-white">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-600">
            <UserRound size={25} />
          </div>

          <p className="mt-6 text-xs font-bold tracking-widest text-blue-300">
            CREATE ACCOUNT
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            회원가입
          </h1>

          <p className="mt-3 text-sm text-slate-300">
            새로운 계정을 만들고 서비스를 시작해 보세요.
          </p>
        </div>

        <form action={registerAction} className="space-y-5 p-8">
          {error === "exists" && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
            >
              <AlertCircle size={17} />
              이미 가입된 이메일입니다. 다른 이메일을 입력해 주세요.
            </div>
          )}

          <div>
            <label
              htmlFor="name"
              className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"
            >
              <UserRound size={16} className="text-blue-600" />
              이름
            </label>

            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="이름을 입력해 주세요."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />
          </div>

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
              autoComplete="new-password"
              minLength={8}
              required
              placeholder="8자 이상 입력해 주세요."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />

            <p className="mt-2 text-xs text-slate-400">
              비밀번호는 최소 8자 이상이어야 합니다.
            </p>
          </div>

          <SubmitButton label="가입하고 로그인" />

          <div className="border-t border-slate-100 pt-5 text-center text-sm text-slate-500">
            이미 계정이 있으신가요?
            <Link
              href="/login"
              className="ml-2 inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700"
            >
              로그인
              <ArrowRight size={14} />
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
