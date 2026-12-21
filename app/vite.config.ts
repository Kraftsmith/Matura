import { defineConfig, type Plugin } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { validateLanguageUseExercises } from './src/data/languageUseExercises.ts'
import { validateListeningSets } from './src/data/listening.ts'
import { writingPromptsByModule } from './src/data/writingPrompts.ts'
import { validateWritingPrompts } from './src/writing.ts'
import { validateReadingSets } from './src/readingCheck.ts'

/** Stops the build on an exercise or a listening set with a broken key, or a writing task off the exam format. */
const checkLanguageUseExercises = (): Plugin => ({
  name: 'check-language-use-exercises',
  buildStart() {
    const problems = validateLanguageUseExercises()
    if (problems.length) this.error(`Środki językowe:\n${problems.join('\n')}`)
    const listening = validateListeningSets()
    if (listening.length) this.error(`Słuchanie:\n${listening.join('\n')}`)
    const reading = validateReadingSets()
    if (reading.length) this.error(`Czytanie:\n${reading.join('\n')}`)
    const writing = validateWritingPrompts(writingPromptsByModule, Object.keys(writingPromptsByModule))
    if (writing.length) this.error(`Pisanie:\n${writing.join('\n')}`)
  },
})

// https://vite.dev/config/
export default defineConfig({
  // The public site (../site) is the root of dist/; the app is served under /app/ on the same host (Spec - Landing §13).
  base: '/app/',
  build: { outDir: 'dist/app', emptyOutDir: true },
  plugins: [react(), tailwindcss(), checkLanguageUseExercises()],
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', 'api/**/*.test.ts'],
  },
})
