interface PromptInputProps {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
}

function PromptInput({ value, onChange, disabled = false }: PromptInputProps) {
  return (
    <div className="flex flex-col h-full">
      <label
        htmlFor="original-prompt"
        className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2"
      >
        Original Prompt
      </label>

      <div className="flex-1 relative">
        <textarea
          id="original-prompt"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          placeholder="Enter your prompt here... Be as detailed as possible for better optimization results."
          className="w-full h-full min-h-[400px] p-4 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 dark:focus:border-primary-400 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-200 resize-none disabled:opacity-50 disabled:cursor-not-allowed scrollbar-thin"
        />

        <div className="absolute bottom-3 right-3 text-xs text-gray-400 dark:text-gray-500 bg-white dark:bg-gray-800 px-2 py-1 rounded">
          {value.length} characters
        </div>
      </div>

      <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        Tip: Include context, desired outcome, and any specific requirements
      </div>
    </div>
  )
}

export default PromptInput
