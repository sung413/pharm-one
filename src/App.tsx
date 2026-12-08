import { CssBaseline, ThemeProvider } from '@mui/material'
import './App.css'
import { ErrorBoundary } from '@/components/error-boundary'
import { RouteContainer } from '@/routes/RouteContainer'
import { theme } from '@/theme'

function App() {

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ErrorBoundary>
        <RouteContainer />
      </ErrorBoundary>
    </ThemeProvider>
  )
}

export default App
