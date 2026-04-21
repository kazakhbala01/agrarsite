'use client' // Error components must be Client Components
 
import { useEffect } from 'react'
import { ServerCrash } from 'lucide-react'
 
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service securely
    console.error(error)
  }, [error])
 
  return (
    <div className="flex flex-col items-center justify-center min-h-[100vh] px-6 text-center bg-slate-50">
      <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6 border border-red-200">
        <ServerCrash className="h-10 w-10 text-red-500" />
      </div>
      <h2 className="text-3xl font-black text-slate-900 mb-4">Что-то пошло не так</h2>
      <p className="text-slate-500 max-w-md mb-8">На сервере произошла непредвиденная ошибка. Мы уже работаем над ее устранением.</p>
      
      <button
        onClick={() => reset()}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-8 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 shadow-md hover:shadow-lg"
      >
        Попробовать еще раз
      </button>
    </div>
  )
}
