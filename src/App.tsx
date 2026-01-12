
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Games } from './pages/Games';
import { FingerTappingGame } from './games/FingerTappingGame';
import { GraspReleaseGame } from './games/GraspReleaseGame';
import { BalloonPopGame } from './games/BalloonPopGame';
import { ShapeMatchingGame } from './games/ShapeMatchingGame';
import { ProgressReport } from './pages/ProgressReport';
import { Settings } from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="games" element={<Games />} />
          <Route path="games/tapping" element={<FingerTappingGame />} />
          <Route path="games/grab" element={<GraspReleaseGame />} />
          <Route path="games/balloon" element={<BalloonPopGame />} />
          <Route path="games/shapes" element={<ShapeMatchingGame />} />
          <Route path="progress" element={<ProgressReport />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
