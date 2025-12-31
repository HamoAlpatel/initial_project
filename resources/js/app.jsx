import "./bootstrap";
import "../css/app.css";
import { createInertiaApp } from "@inertiajs/react";
import { createRoot } from "react-dom/client";
import DashboardLayout from "./Pages/Layouts/DashboardLayout/DashboardLayout";
import WebsiteLayout from "./Pages/Layouts/WebsiteLayout/WebsiteLayout";

createInertiaApp({
    resolve: (name) => {
        const pages = import.meta.glob("./Pages/**/*.jsx", { eager: true });
        let page = pages[`./Pages/${name}.jsx`];
        if (name.startsWith("Dashboard")) {
            page.default.layout =
                page.default.layout ||
                ((page) => <DashboardLayout children={page} />);
        } else {
            page.default.layout =
                page.default.layout ||
                ((page) => <WebsiteLayout children={page} />);
        }

        return page;

        // return pages[`./Pages/${name}.jsx`];
    },

    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
});
