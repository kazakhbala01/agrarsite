import Link from 'next/link';
import { Home, AlertTriangle } from 'lucide-react';
 
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
        <AlertTriangle className="h-10 w-10 text-slate-400" />
      </div>
      <h2 className="text-3xl font-black text-slate-900 mb-4">Страница не найдена</h2>
      <p className="text-slate-500 max-w-md mb-8">Мы не смогли найти запрашиваемую вами страницу. Возможно, она была удалена или вы ошиблись при вводе адреса.</p>
      
      <Link href="/" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 shadow-md hover:shadow-lg">
         <Home className="h-4 w-4" />
         Вернуться на главную
      </Link>
    </div>
  )
}
