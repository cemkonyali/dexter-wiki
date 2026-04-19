import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import SeasonsPage from './pages/SeasonsPage';
import EpisodesPage from './pages/EpisodesPage';
import EpisodeDetailPage from './pages/EpisodeDetailPage';
import CastPage from './pages/CastPage';
import SearchPage from './pages/SearchPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-neutral-950">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/"                          element={<HomePage />} />
            <Route path="/seasons"                   element={<SeasonsPage />} />
            <Route path="/seasons/:seasonId/episodes" element={<EpisodesPage />} />
            <Route path="/episodes/:episodeId"       element={<EpisodeDetailPage />} />
            <Route path="/cast"                      element={<CastPage />} />
            <Route path="/search"                    element={<SearchPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
