import StartPage from "../pages/upload/StartPage.tsx";
import FilePage from "../pages/analyze/FilePage.tsx";

const routes = [
    {
        path: "/",
        element: StartPage,
    },
    {
        path: "/file",
        element: FilePage,
    },
];

export default routes;