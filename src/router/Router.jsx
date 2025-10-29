import React from "react";
import { createBrowserRouter } from "react-router-dom";
import ProtectedRoutes from "./ProtectedRoutes";

export const buildRouter = (routesConfig) => {
    return createBrowserRouter(
        routesConfig.map(({ path, element, layout, needLogin }) => ({
            path,
            element: (
                <ProtectedRoutes needLogin={needLogin}>
                    {layout ? React.cloneElement(layout, {}, element) : element}
                </ProtectedRoutes>
            ),
        }))
    );
}

