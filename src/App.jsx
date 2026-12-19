import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Ajouter from './ajoute'
import Modifier from './modifier'
import Noteslist from './noteslist'

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand bg-body-tertiary mb-4">
        <div className="container">
          <span className="navbar-brand">Notes</span>
          <div className="navbar-nav">
            <Link className="nav-link" to="/">Les notes</Link>
            <Link className="nav-link" to="/ajouter">Ajouter note</Link>
          </div>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Noteslist />} />
          <Route path="/ajouter" element={<Ajouter />} />
          <Route path="/modifier/:id" element={<Modifier />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
