import React from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import ListarChamados from './components/chamado/ListarChamados';
import CadastrarChamado from './components/chamado/CadastrarChamado';

function App() {
  return (
      <BrowserRouter>
      <div className="App">
        <nav>
          <ul>
            <li>
              <Link to="/">Lista de Chamados</Link>
            </li>
            <li>
              <Link to="/chamado/cadastrar">Cadastro de Chamado</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<ListarChamados />} />
          <Route path="chamado/cadastrar" element={<CadastrarChamado />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
