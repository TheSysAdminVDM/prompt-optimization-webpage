function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <div className="relative w-16 h-16">
        {/* Outer ring */}
        <div className="absolute inset-0 border-4 border-primary-200 dark:border-primary-900 rounded-full"></div>

        {/* Spinning ring */}
        <div className="absolute inset-0 border-4 border-transparent border-t-primary-600 dark:border-t-primary-400 rounded-full animate-spin"></div>

        {/* Inner pulsing dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-3 bg-primary-600 dark:bg-primary-400 rounded-full animate-pulse"></div>
        </div>
      </div>

      <div className="text-center">
        <p className="text-gray-700 dark:text-gray-300 font-medium mb-1">
          Processing your prompt
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          This may take a few moments...
        </p>
      </div>

      {/* Animated progress dots */}
      <div className="flex gap-1.5">
        <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  )
}

export default LoadingSpinner
