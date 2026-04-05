import { AlertCircle } from 'lucide-react'

export default function ErrorState({ message = 'Something went wrong', onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-[#a0a0a0]">
      <AlertCircle size={40} className="text-red-400" />
      <p className="text-sm">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="text-[#6366f1] text-sm hover:underline">
          Try again
        </button>
      )}
    </div>
  )
}
