
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Package,
  ShieldCheck,
} from "lucide-react";
import { products } from "@/lib/products";
import LikeButton from "@/components/LikeButton";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
      >
        <ArrowLeft size={16} />
        상품 목록으로
      </Link>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <Package size={28} />
          </div>

          <p className="mt-8 text-xs font-bold tracking-widest text-blue-600">
            PRODUCT DETAILS
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {product.name}
          </h1>

          <p className="mt-6 whitespace-pre-wrap text-base leading-8 text-slate-600">
            {product.description}
          </p>

          <div className="mt-10 border-t border-slate-100 pt-7">
            <p className="text-sm font-medium text-slate-400">상품 가격</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {product.price.toLocaleString()}
              <span className="ml-1 text-lg font-semibold">원</span>
            </p>
          </div>
        </section>

        <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <ShieldCheck size={18} className="text-blue-600" />
            상품 정보
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">상품 번호</span>
              <span className="font-semibold text-slate-800">
                #{product.id}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">등록 상태</span>
              <span className="flex items-center gap-1 font-semibold text-emerald-600">
                <CheckCircle2 size={15} />
                정상
              </span>
            </div>

            <div className="border-t border-slate-100 pt-5">
              <p className="mb-3 text-sm font-semibold text-slate-700">
                이 상품이 마음에 들어?
              </p>
              <LikeButton />
            </div>
          </div>

          <Link
            href="/products"
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            목록으로 돌아가기
            <ArrowUpRight size={16} />
          </Link>
        </aside>
      </div>
    </div>
  );
}
