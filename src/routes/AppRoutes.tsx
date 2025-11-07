// src/routes/AppRoutes.tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Header from "@/components/Header";
import Footer from "@/layout/Footer";

import Home from "@/pages/Home";
import About from "@/pages/About";
import FAQ from "@/pages/FAQ";
import Contato from "@/pages/Contato";

import Integrantes from "@/pages/Integrantes";
import IntegranteDetalhe from "@/pages/IntegranteDetalhe";

import Pacientes from "@/pages/Pacientes";
import PacienteDetalhe from "@/pages/PacienteDetalhe";
import PacienteForm from "@/pages/PacienteForm";

import NotFound from "@/pages/NotFound";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <div className="min-h-dvh flex flex-col">
        <Header />
        <main className="flex-1 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contato" element={<Contato />} />

            <Route path="/integrantes" element={<Integrantes />} />
            <Route path="/integrantes/:id" element={<IntegranteDetalhe />} />

            {/* Pacientes */}
            <Route path="/pacientes" element={<Pacientes />} />
            <Route path="/pacientes/novo" element={<PacienteForm />} />
            <Route path="/pacientes/:id/editar" element={<PacienteForm />} />
            <Route path="/pacientes/:id" element={<PacienteDetalhe />} />

            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
