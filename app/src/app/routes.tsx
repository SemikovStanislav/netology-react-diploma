// src/routes.tsx
import {createBrowserRouter} from "react-router-dom";
import {Page404, PageAbout, PageContacts} from "@/pages";
import {Layout} from "@/widgets/Layout";



export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout/>,
        children: [
            { index: true, element: <h1>Home</h1> },
            { path: "about", element: <PageAbout  /> },
            { path: "contacts", element: <PageContacts /> },
            { path: "*", element: <Page404 /> },
        ],
    },
]);
