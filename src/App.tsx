import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProjectProvider } from './context/ProjectContext';
import { Navbar } from './components/Layout/Navbar';
import { PreProductionPage } from './pages/PreProductionPage';
import { ProductionPage } from './pages/ProductionPage';
import { PostProductionPage } from './pages/PostProductionPage';

function App() {
  return (
    <BrowserRouter>
      <ProjectProvider>
        <div className="min-h-screen bg-[#0a0a0a]">
          <Navbar />
          <Routes>
            <Route path="/" element={<PreProductionPage />} />
            <Route path="/production" element={<ProductionPage />} />
            <Route path="/post-production" element={<PostProductionPage />} />
          </Routes>
        </div>
      </ProjectProvider>
    </BrowserRouter>
  );
}

export default App;
