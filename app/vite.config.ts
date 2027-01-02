import { existsSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vitest/config'
import { runnerImport } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { validateLanguageUseExercises } from './src/data/languageUseExercises.ts'
import { validateListeningSets } from './src/data/listening.ts'
import { validateReadingSets } from './src/readingCheck.ts'

/** Stops the build on an exercise or a set with a broken key, a writing task off the exam format or a topic without one, a broken topic-test task or oral task, a task missing from the lessons or standing in two, a rule missing from the grammar handbook, a mock exam off the CKE format, or a finished topic below the minimum; warns about the rest. */
const checkLanguageUseExercises = (): Plugin => ({
  name: 'check-language-use-exercises',
  async buildStart() {
    const problems = validateLanguageUseExercises()
    if (problems.length) this.error(`Środki językowe:\n${problems.join('\n')}`)
    const listening = validateListeningSets()
    if (listening.length) this.error(`Słuchanie:\n${listening.join('\n')}`)
    const reading = validateReadingSets()
    if (reading.length) this.error(`Czytanie:\n${reading.join('\n')}`)
    // The topic data imports without extensions, so it is loaded through Vite rather than by the config itself.
    const { module } = await runnerImport<{ coverageReport: () => { errors: string[]; warnings: string[] }; validateWriting: () => string[]; validateTopicTests: () => string[]; validateOral: () => string[]; validateHandbook: () => string[]; validateUnits: (byModule?: undefined, complete?: undefined, modules?: undefined, pictureExists?: (src: string) => boolean) => { errors: string[]; warnings: string[] } }>('./src/coverageCheck.ts', { configFile: false, logLevel: 'silent' })
    const writing = module.validateWriting()
    if (writing.length) this.error(`Pisanie:\n${writing.join('\n')}`)
    const tests = module.validateTopicTests()
    if (tests.length) this.error(`Test tematu:\n${tests.join('\n')}`)
    const oral = module.validateOral()
    if (oral.length) this.error(`Mówienie:\n${oral.join('\n')}`)
    const handbook = module.validateHandbook()
    if (handbook.length) this.error(`Repetytorium gramatyczne:\n${handbook.join('\n')}`)
    const units = module.validateUnits(undefined, undefined, undefined, (src) => existsSync(new URL(`./public${src}`, import.meta.url)))
    if (units.errors.length) this.error(`Lekcje:\n${units.errors.join('\n')}`)
    if (units.warnings.length) this.warn(`Lekcje, czego jeszcze brakuje:\n${units.warnings.join('\n')}`)
    const { module: exam } = await runnerImport<{ examReport: () => string[] }>('./api/_lib/exam/report.ts', { configFile: false, logLevel: 'silent' })
    const papers = exam.examReport()
    if (papers.length) this.error(`Egzamin:\n${papers.join('\n')}`)
    const coverage = module.coverageReport()
    if (coverage.errors.length) this.error(`Objętość kursu (Spec - Egzamin i luki §5):\n${coverage.errors.join('\n')}`)
    if (coverage.warnings.length) this.warn(`Objętość kursu, czego jeszcze brakuje (§5):\n${coverage.warnings.join('\n')}`)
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
