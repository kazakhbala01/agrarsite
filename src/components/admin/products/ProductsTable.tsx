"use client";

import { Edit, Image as ImageIcon, MoreVertical, PackageOpen, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";
import { formatPrice } from "@/lib/utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ProductsTable({ products }: { products: any[] }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = React.useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm("Вы уверены, что хотите удалить этот товар? Убедитесь, что он не привязан к заказам!")) return;
    
    setIsDeleting(id);
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const error = await res.json();
        alert(error.message || "Ошибка при удалении");
        return;
      }
      router.refresh();
    } catch (error) {
      alert("Ошибка при подключении к серверу.");
    } finally {
      setIsDeleting(null);
    }
  };

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-12 text-center text-slate-500">
        <PackageOpen className="mb-4 h-16 w-16 text-slate-300" />
        <h3 className="mb-2 text-lg font-bold text-slate-900">Товары не найдены</h3>
        <p className="text-sm">В каталоге пока нет товаров или они не найдены по запросу.</p>
        <Link
          href="/admin/products/new"
          className="mt-6 rounded-xl bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary/90"
        >
          Добавить товар
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <th className="px-6 py-4">Товар</th>
              <th className="px-6 py-4">Категория</th>
              <th className="px-6 py-4">Цена</th>
              <th className="px-6 py-4">Остаток</th>
              <th className="px-6 py-4">Статус</th>
              <th className="px-6 py-4 text-right">Действия</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {products.map((product) => (
              <tr key={product.id} className="transition-colors hover:bg-slate-50/70">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-100 overflow-hidden border border-slate-200">
                       {product.images?.[0]?.url ? (
                          <img src={product.images[0].url} alt={product.nameRu} className="h-full w-full object-cover" />
                       ) : (
                          <ImageIcon className="h-5 w-5 text-slate-400" />
                       )}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 line-clamp-1" title={product.nameRu}>{product.nameRu}</div>
                      <div className="text-xs text-slate-500 font-mono mt-0.5">SKU: {product.sku}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600 font-medium">
                   {product.category?.nameRu || "—"}
                </td>
                <td className="px-6 py-4 font-bold text-slate-900">
                  {formatPrice(Number(product.price))}
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center justify-center px-2.5 py-1 rounded-md font-semibold ${product.stock <= product.lowStockAlert ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-slate-100 text-slate-700'}`}>
                     {product.stock} {product.unit}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                      product.isActive
                        ? "bg-green-50 text-green-700 border border-green-200"
                        : "bg-slate-100 text-slate-600 border border-slate-200"
                    }`}
                  >
                    {product.isActive ? "Активен" : "Скрыт"}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      title="Редактировать"
                    >
                      <Edit className="h-4 w-4" />
                    </Link>
                    <button
                      disabled={isDeleting === product.id}
                      onClick={() => handleDelete(product.id)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      title="Удалить"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
