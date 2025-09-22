// src/routes.tsx
import {createBrowserRouter} from "react-router-dom";
import {Page404, PageAbout, PageContacts, PageMain, PageSandbox} from "@/pages";
import {Layout} from "@/widgets/Layout";



export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout/>,
        children: [
            { index: true, element: <PageMain /> },
            { path: "about", element: <PageAbout /> },
            { path: "contacts", element: <PageContacts /> },
            { path: "sbx", element: <PageSandbox />},
            { path: "*", element: <Page404 /> },
        ],
    },
]);
