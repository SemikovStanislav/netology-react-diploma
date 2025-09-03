// src/routes.tsx
import {createBrowserRouter} from "react-router-dom";
import {Page404, PageAbout, PageContacts} from "@/pages";
import {Layout} from "@/widgets/Layout";
import {PageMain} from "@/pages/PageMain.tsx";



export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout/>,
        children: [
            { index: true, element: <PageMain /> },
            { path: "about", element: <PageAbout /> },
            { path: "contacts", element: <PageContacts /> },
            { path: "*", element: <Page404 /> },
        ],
    },
]);
