import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import Sobre from './pages/Sobre';
import Servicos from './pages/Servicos';
import Agendamento from './pages/Agendamento';
import Login from './pages/Login';
import Cadastro from './pages/Cadastro';         // ← adicionar
import ClienteDashboard from './pages/ClienteDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Pagamento from './pages/Pagamento';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/"            element={<Landing />} />
        <Route path="/sobre"       element={<Sobre />} />
        <Route path="/servicos"    element={<Servicos />} />
        <Route path="/agendamento" element={<Agendamento />} />
        <Route path="/login"       element={<Login />} />
        <Route path="/cadastro"    element={<Cadastro />} />  {/* ← adicionar */}
        <Route path="/cliente"     element={<ClienteDashboard />} />
        <Route path="/admin"       element={<AdminDashboard />} />
        <Route path="/pagamento"   element={<Pagamento />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;