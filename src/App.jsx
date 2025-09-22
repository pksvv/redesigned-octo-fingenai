import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/index'
import Slideshow from './pages/Slideshow'
import Architecture from './pages/Architecture'
import PresentationUseCases from './pages/PresentationUseCases'
import AgentsOrchestration from './pages/AgentsOrchestration'
import DataIntegration from './pages/DataIntegration'
import ModelLayer from './pages/ModelLayer'
import InfrastructureSecurity from './pages/InfrastructureSecurity'
import Roadmap from './pages/Roadmap'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/slideshow" element={<Slideshow />} />
        <Route path="/architecture" element={<Architecture />} />
        <Route path="/presentation-use-cases" element={<PresentationUseCases />} />
        <Route path="/agents-orchestration" element={<AgentsOrchestration />} />
        <Route path="/data-integration" element={<DataIntegration />} />
        <Route path="/model-layer" element={<ModelLayer />} />
        <Route path="/infrastructure-security" element={<InfrastructureSecurity />} />
        <Route path="/roadmap" element={<Roadmap />} />
      </Routes>
    </Router>
  )
}

export default App