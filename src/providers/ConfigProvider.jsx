import { createContext, useContext, useMemo } from "react";
import AppLayout from "../layouts/AppLayout";
import Index from "../pages/Index";
import Dashboard from "../pages/Dashboard";

export const ConfigContext = createContext();

const ConfigProvider = ({ children }) => {
    const routesConfig = useMemo(() => [
        { path: "/", element: <Index />, layout: <AppLayout />, needLogin: false },
        { path: "/dashboard", element: <Dashboard />, layout: <AppLayout />, needLogin: true },
    ], []);

    return (
        <ConfigContext.Provider value={{ routesConfig }}>
            {children}
        </ConfigContext.Provider>
    );
}

export default ConfigProvider;

export const useConfig = () => {
    const ctx = useContext(ConfigContext);
    if (!ctx) throw new Error("useConfig must be used within ConfigContext!");
    return ctx;
}