"use client";

import { Edit, FolderTree, MoreVertical, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function CategoriesTable({ categories }: { categories: any[] }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = React.useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm("Вы уверены, что хотите удалить эту категорию?")) return;
    
    setIsDeleting(id);
    try {
      const res = await fetch(`/api/admin/categories/${id}`, {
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

  if (categories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-12 text-center text-slate-500">
        <FolderTree className="mb-4 h-16 w-16 text-slate-300" />
        <h3 className="mb-2 text-lg font-bold text-slate-900">Категории не найдены</h3>
        <p className="text-sm">Список категорий пуст. Создайте первую категорию.</p>
        <Link
          href="/admin/categories/new"
          className="mt-6 rounded-xl bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary/90"
        >
          Создать категорию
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
              <th className="px-6 py-4">Название (RU/EN)</th>
              <th className="px-6 py-4">Slug</th>
              <th className="px-6 py-4">Товары</th>
              <th className="px-6 py-4">Статус</th>
              <th className="px-6 py-4 text-right">Действия</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {categories.map((category) => (
              <tr key={category.id} className="transition-colors hover:bg-slate-50/70">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                       <FolderTree className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">{category.nameRu}</div>
                      {category.nameEn && <div className="text-xs text-slate-500">{category.nameEn}</div>}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-500 font-mono text-xs">{category.slug}</td>
                <td className="px-6 py-4 font-semibold text-slate-700">
                  <span className="inline-flex items-center justify-center bg-slate-100 px-2.5 py-1 rounded-md">
                     {category._count?.products || 0}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                      category.isActive
                        ? "bg-green-50 text-green-700 border border-green-200"
                        : "bg-slate-100 text-slate-600 border border-slate-200"
                    }`}
                  >
                    {category.isActive ? "Активна" : "Скрыта"}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/categories/${category.id}/edit`}
                      className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      title="Редактировать"
                    >
                      <Edit className="h-4 w-4" />
                    </Link>
                    <button
                      disabled={isDeleting === category.id}
                      onClick={() => handleDelete(category.id)}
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
