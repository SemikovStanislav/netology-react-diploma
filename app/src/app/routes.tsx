// src/routes.tsx
import {createBrowserRouter, Outlet} from "react-router-dom";
import {Page404, PageAbout, PageContacts} from "@/pages";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <><h1>Main Layout</h1><Outlet/></>,
        children: [
            { index: true, element: <h1>Home</h1> },
            { path: "about", element: <PageAbout /> },
            { path: "contacts", element: <PageContacts /> },
            { path: "*", element: <Page404 /> },
        ],
    },
]);
