import { Routes, Route, Link, useNavigate } from "react-router";
import './App.css'
import { Home } from "./pages/Home";
import { Private } from "./pages/Private";
import { RequireAuth } from "./contexts/Auth/RequireAuth";
import { useContext } from "react";
import { AuthContext } from "./contexts/Auth/AuthContext";

function App() {

  const auth = useContext(AuthContext);
  const navigate= useNavigate();

  const handleLogout = async () => {
    await auth.signout();
    navigate('/');
  }

  return (
    <>
      <div className='App'>
        <header>
          <h1>Bem vindo!</h1>
          <nav>
            <Link to="/" >Home</Link>
            <Link to="/private" >Login</Link>
            {auth.user && <button onClick={handleLogout}>Sair</button>}
            
          </nav>
        </header>
        <hr />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/private" element={<RequireAuth><Private /></RequireAuth>} />
        </Routes>
      </div>
      <div className="footer">&copy;2025 Elias Gomes</div>
    </>
  )
}

export default App
