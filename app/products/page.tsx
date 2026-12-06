
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Package,
  ShoppingBag,
} from "lucide-react";
import { products } from "@/lib/products";

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-10">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
        >
          <ArrowLeft size={16} />
          메인으로 돌아가기
        </Link>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-widest text-blue-600">
              PRODUCT CATALOG
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              상품 목록
            </h1>
            <p className="mt-3 text-sm text-slate-500">
              Workspace에 등록된 상품을 확인할 수 있어.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600">
            <ShoppingBag size={17} className="text-blue-600" />
            총 {products.length}개 상품
          </div>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="flex min-h-72 flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white text-center">
          <Package size={40} className="text-slate-300" />
          <h2 className="mt-5 font-bold text-slate-800">
            등록된 상품이 없어.
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            메인 페이지에서 첫 번째 상품을 등록해 봐.
          </p>
          <Link
            href="/"
            className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            상품 등록하기
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/50"
            >
              <div className="flex items-start justify-between">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Package size={23} />
                </div>
                <ArrowUpRight
                  size={19}
                  className="text-slate-300 transition group-hover:text-blue-600"
                />
              </div>

              <div className="mt-8">
                <p className="text-xs font-semibold tracking-wider text-slate-400">
                  PRODUCT
                </p>
                <h2 className="mt-2 text-lg font-bold text-slate-900 transition group-hover:text-blue-600">
                  {product.name}
                </h2>
                <p className="mt-3 text-xl font-bold text-slate-900">
                  {product.price.toLocaleString()}원
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-400 transition group-hover:text-blue-600">
                상품 상세 보기
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
