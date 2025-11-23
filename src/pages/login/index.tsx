import { useContext, useState } from "react"
import { AuthContext } from "../../contexts/Auth/AuthContext";
import { useNavigate } from "react-router";

import './login.css'

export const Login = () => {
    const navigate = useNavigate();
    const auth = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');


    const handleLogin = async () => {
        if (email && password) {
            const isLogged = await auth.signin(email, password);
            if (isLogged) {
                navigate('/');
            } else { alert('Não deu certo') }
        }
    }

    return (
        <div className="main">
            <div className="conteudo">
                <div className="card">
                    <h2>Login</h2>
                    <input
                        className="login-email"
                        type="text"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="Digite seu email"
                    />
                    <input
                    className="login-password"
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="Digite sua senha"
                    />
                    <button onClick={handleLogin}>Logar</button>
                </div>
            </div>
        </div>
    )
}