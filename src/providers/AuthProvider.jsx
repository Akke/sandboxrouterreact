import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
        console.log("mounted")
        //setAuthorized(true);
    }, [])

    return (
        <AuthContext.Provider value={{ authorized }}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthContext!");
    return ctx;
}