import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PetProvider } from './context/PetContext';
import { ToastProvider } from './context/ToastContext';
import ScrollToTop from './components/ScrollToTop';
import Layout from './components/Layout';

// Pages
import Landing from './pages/Landing';
import Pets from './pages/Pets';
import PetDetails from './pages/PetDetails';
import AdoptionForm from './pages/AdoptionForm';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

const NotFound = () => <div className="p-20 text-center text-3xl font-bold text-neutral-300">404 - Page Not Found</div>;

function App() {
  return (
    <Router>
      <ScrollToTop />
      <ToastProvider>
        <AuthProvider>
          <PetProvider>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Landing />} />
                <Route path="pets" element={<Pets />} />
                <Route path="pets/:id" element={<PetDetails />} />
                <Route path="pets/:id/adopt" element={<AdoptionForm />} />
                <Route path="about" element={<About />} />
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="profile" element={<Dashboard />} />
                <Route path="admin" element={<Dashboard />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </PetProvider>
        </AuthProvider>
      </ToastProvider>
    </Router>
  );
}

export default App;
