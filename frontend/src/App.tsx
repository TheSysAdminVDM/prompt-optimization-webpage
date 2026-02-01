import { useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import Header from './components/Header'
import PromptInput from './components/PromptInput'
import OptimizedOutput from './components/OptimizedOutput'
import SubmitButton from './components/SubmitButton'
import LoadingSpinner from './components/LoadingSpinner'
import { optimizePrompt } from './services/api'

function App() {
  const [originalPrompt, setOriginalPrompt] = useState('')
  const [optimizedPrompt, setOptimizedPrompt] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleOptimize = async () => {
    if (!originalPrompt.trim()) {
      setError('Please enter a prompt to optimize')
      return
    }

    setIsLoading(true)
    setError(null)
    setOptimizedPrompt('')

    try {
      const result = await optimizePrompt(originalPrompt)
      setOptimizedPrompt(result.optimizedPrompt)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to optimize prompt')
      console.error('Optimization error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleClear = () => {
    setOriginalPrompt('')
    setOptimizedPrompt('')
    setError(null)
  }

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <Header />

        <main className="container mx-auto px-4 py-8 max-w-7xl">
          <div className="mb-8 text-center">
            <p className="text-gray-600 dark:text-gray-300 text-lg">
              Transform your prompts into optimized, professional versions with AI assistance
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-red-600 dark:text-red-400 text-center font-medium">
                {error}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <PromptInput
              value={originalPrompt}
              onChange={setOriginalPrompt}
              disabled={isLoading}
            />

            <OptimizedOutput
              value={optimizedPrompt}
              isLoading={isLoading}
            />
          </div>

          <div className="flex justify-center gap-4">
            <SubmitButton
              onClick={handleOptimize}
              disabled={isLoading || !originalPrompt.trim()}
              isLoading={isLoading}
            />

            <button
              onClick={handleClear}
              disabled={isLoading}
              className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Clear
            </button>
          </div>

          {isLoading && (
            <div className="mt-8 flex justify-center">
              <LoadingSpinner />
            </div>
          )}
        </main>

        <footer className="mt-16 py-6 border-t border-gray-200 dark:border-gray-800">
          <p className="text-center text-gray-500 dark:text-gray-400 text-sm">
            Powered by AI - Built with React, TypeScript & Tailwind CSS
          </p>
        </footer>
      </div>
    </ThemeProvider>
  )
}

export default App
