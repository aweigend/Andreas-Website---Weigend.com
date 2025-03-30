export default function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center h-64">
      <div className="relative w-20 h-20">
        <div className="absolute top-0 left-0 right-0 bottom-0 rounded-full border-4 border-blue-200"></div>
        <div className="absolute top-0 left-0 right-0 bottom-0 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
      </div>
    </div>
  )
} 