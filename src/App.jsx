import { RouterProvider } from "react-router-dom";
import AuthProvider from "./providers/AuthProvider";
import { buildRouter } from "./router/Router";
import ConfigProvider, { useConfig } from "./providers/ConfigProvider";

function RouterWrapper() {
    const { routesConfig } = useConfig();
    const router = buildRouter(routesConfig);
    return <RouterProvider router={router} />;
}

function App() {
    return (
        <ConfigProvider>
            <AuthProvider>
                <RouterWrapper />
            </AuthProvider>
        </ConfigProvider>
    );
}

export default App;
