'use client'
import { store } from '@/store/store'
import { ThemeProvider } from '@mui/material'
import { Suspense, useEffect, useState } from 'react'
import { Provider } from 'react-redux'
import theme from '../theme/theme'
import { ToastProvider } from '@/context/ToastContext'

const AppProvider = ({ children }) => {
  const [mount, setMount] = useState(false)

  useEffect(() => {
    setMount(true)
  }, [])

  if (!mount) {
    return null
  }

  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <ToastProvider>
          <Suspense>
            <>{children}</>
          </Suspense>
        </ToastProvider>
      </ThemeProvider>
    </Provider>
  )
}

export default AppProvider
