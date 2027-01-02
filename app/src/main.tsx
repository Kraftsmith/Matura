import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { SettingsProvider } from './settings'
import { UserProvider } from './user'
import { AppProviders } from './AppProviders'
import { takeMailMark, tellMailOpened } from './mailOpen'
import { validateLanguageUseExercises } from './data/languageUseExercises'

if (import.meta.env.DEV) validateLanguageUseExercises().forEach((problem) => console.error(problem))

const mail = takeMailMark(window.location.href)
if (mail) {
  window.history.replaceState(null, '', mail.rest)
  tellMailOpened(mail.id)
}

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
