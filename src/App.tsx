import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { LandingPage } from './pages/LandingPage';
import { EmployeePortal } from './pages/EmployeePortal';
import { EmployerPortal } from './pages/EmployerPortal';
import { DemoModeBadge } from './components/shared/DemoModeBadge';
import { RoleSwitcher } from './components/shared/RoleSwitcher';

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <BrowserRouter>
          <RoleSwitcher />
          <DemoModeBadge />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/employee/*" element={<EmployeePortal />} />
            <Route path="/employer/*" element={<EmployerPortal />} />
          </Routes>
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
