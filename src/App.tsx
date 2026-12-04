import './App.css'
import { ErrorBoundary } from '@/components/error-boundary'
import { RouteContainer } from '@/routes/RouteContainer'

function App() {

  return (
    <ErrorBoundary>
      <RouteContainer />
    </ErrorBoundary>
  )
}

export default App
