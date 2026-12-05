import React from 'react'
import { RouterProvider } from 'react-router-dom'
import router from './router'
import { QueryClientProvider , QueryClient} from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { ToastContainer } from 'react-toastify'
import { ThemeProvider } from '@mui/material/styles'
import getTheme from './theme'
import useLanguageStore from './store/useLanguageStore'
import useThemeStore from './store/useThemeStore'
import { CssBaseline } from '@mui/material'
import { useEffect } from 'react'
import i18n from './i18n'
export default function App() {

  const mode = useThemeStore((state) => state.mode);

  const theme = getTheme(mode);

  const queryClient = new QueryClient();

  const language = useLanguageStore((state) => state.language);

  useEffect(()=> {
    i18n.changeLanguage(language);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  },[language])

  

  return (
    <>
      <ThemeProvider theme={theme}>
        <QueryClientProvider client={queryClient}>
          <CssBaseline />
          <RouterProvider router={router} />
          <ToastContainer />
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </ThemeProvider>
    </>
  )
}
