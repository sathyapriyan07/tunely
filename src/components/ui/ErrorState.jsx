import { AlertCircle } from 'lucide-react'

export default function ErrorState({ message = 'Something went wrong', onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 text-[#8e8e93]">
      <div className="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center">
        <AlertCircle size={26} className="text-red-400" />
      </div>
      <p className="text-sm font-medium text-[#f2f2f7]">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="text-[#fa2d55] text-sm font-medium hover:underline transition-colors"
        >
          Try again
        </button>
      )}
    </div>
  )
}
