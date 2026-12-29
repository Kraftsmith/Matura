import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { SettingsProvider } from './settings'
import { UserProvider } from './user'
import { AppProviders } from './AppProviders'
import { validateLanguageUseExercises } from './data/languageUseExercises'

if (import.meta.env.DEV) validateLanguageUseExercises().forEach((problem) => console.error(problem))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SettingsProvider>
      <UserProvider>
        <AppProviders>
          <App />
        </AppProviders>
      </UserProvider>
    </SettingsProvider>
  </StrictMode>,
)
