import { HashRouter, Routes, Route } from 'react-router-dom';
import Cursor from './components/Cursor';
import Portfolio from './components/Sections';
import AdminPage from './components/AdminPage';
import { StoreProvider } from './context/StoreContext';
import { AdminProvider } from './context/AdminContext';

export default function App() {
  return (
    <StoreProvider>
      <AdminProvider>
        <Cursor />
        <HashRouter>
          <Routes>
            <Route path="/" element={<Portfolio />} />
            <Route path="/secret-admin" element={<AdminPage />} />
          </Routes>
        </HashRouter>
      </AdminProvider>
    </StoreProvider>
  );
}
