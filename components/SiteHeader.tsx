
import Link from "next/link";
import {
  Home,
  Package,
  Bell,
  FileText,
  ArrowUpRight,
  LogIn,
  LogOut,
  UserRound,
} from "lucide-react";
import { auth } from "@/auth";
import { logoutAction } from "@/lib/actions";

const navItems = [
  { href: "/", label: "홈", icon: Home },
  { href: "/products", label: "상품", icon: Package },
  { href: "/notices", label: "공지사항", icon: Bell },
  { href: "/about", label: "소개", icon: FileText },
];

export async function SiteHeader() {
  const session = await auth();
  const user = session?.user;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* 로고 */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-blue-600 text-sm font-black text-white shadow-md shadow-blue-600/20">
            W
          </div>

          <div>
            <p className="text-sm font-bold tracking-tight text-slate-900">
              Workspace
            </p>
            <p className="text-[10px] font-medium tracking-widest text-slate-400">
              WEB SECURITY LAB
            </p>
          </div>
        </Link>

        {/* 네비게이션 */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"
              >
                <Icon size={17} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* 우측 영역 */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 sm:flex">
                <UserRound size={17} className="text-blue-600" />
                <span className="text-sm font-semibold text-slate-700">
                  {user.name ?? user.email}
                </span>
              </div>

              <form action={logoutAction}>
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-slate-100"
                >
                  <LogOut size={15} />
                  로그아웃
                </button>
              </form>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="flex items-center gap-1 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-slate-100"
              >
                <LogIn size={15} />
                로그인
              </Link>

              <Link
                href="/register"
                className="rounded-xl bg-blue-600 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-blue-700"
              >
                회원가입
              </Link>
            </div>
          )}

          <Link
            href="/notices/new"
            className="hidden items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-700 sm:flex"
          >
            글쓰기
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      {/* 모바일 메뉴 */}
      <nav className="flex justify-around border-t border-slate-100 px-2 py-2 md:hidden">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center gap-1 px-3 py-1 text-xs font-medium text-slate-500 hover:text-blue-600"
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
