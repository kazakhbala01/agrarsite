import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import * as React from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function EmptyCart({ lang }: any) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-white px-4 py-16 sm:px-6 lg:px-8 text-center shadow-sm">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-slate-50 border border-slate-100 drop-shadow-sm">
        <ShoppingCart className="h-10 w-10 text-slate-400" />
      </div>
      <h2 className="mb-2 text-2xl font-bold tracking-tight text-slate-900">
        Корзина пуста
      </h2>
      <p className="mb-8 max-w-sm text-slate-500">
        Похоже, вы еще ничего не добавили в корзину. Перейдите в каталог, чтобы
        найти уникальные агрорешения для вашего хозяйства.
      </p>
      <Link
        href={`/${lang}/catalog`}
        className="rounded-xl bg-primary px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary/90 hover:shadow-lg focus:ring-2 focus:ring-primary focus:ring-offset-2"
      >
        Перейти в каталог
      </Link>
    </div>
  );
}
