import { useEffect, useState, type JSX } from "react"
import { AuthContext } from "./AuthContext"
import type { User } from "../../types/User";
import { useApi } from "../../hooks/useApi";

export const AuthPriveder = ({ children }: { children: JSX.Element }) => {

    const [user, setUser] = useState<User | null>(null);
    const api = useApi();

    const getToken = () => localStorage.getItem('authToken');

    const setToken = (token: string | null) => {
        if (token) {
            localStorage.setItem("authToken", token);
        } else {
            localStorage.removeItem("authToken");
        }
    }
    // LOGIN
    const signin = async (email: string, password: string) => {
        const data = await api.login(email, password);
        if (data.user && data.token) {
            setUser(data.user);
            setToken(data.token);
            return true;
        }
        return false;
    }
    // LOGOUT
    const signout = async () => {
        const storageData = getToken();
        if (storageData) {
            await api.logout(storageData);
            setUser(null);
            setToken(null);
        }
    }

    useEffect(() => {
        const validaToken = async () => {
            const storageData = getToken();
            if (storageData) {
                const data = await api.validateToken(storageData);
                if (data.user) {
                    setUser(data.user);
                }else{
                    setToken(null);
                }
            }
        }
        validaToken();
    }, []);

    return (
        <AuthContext.Provider value={{ user, signin, signout }}>
            {children}
        </AuthContext.Provider>
    )
}
