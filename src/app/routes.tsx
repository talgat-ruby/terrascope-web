import { createBrowserRouter } from "react-router";
import { Upload } from "./pages/Upload";
import { Processing } from "./pages/Processing";
import { Results } from "./pages/Results";
import { Statistics } from "./pages/Statistics";
import { Export } from "./pages/Export";
import { Instructions } from "./pages/Instructions";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Upload,
  },
  {
    path: "/processing",
    Component: Processing,
  },
  {
    path: "/results",
    Component: Results,
  },
  {
    path: "/statistics",
    Component: Statistics,
  },
  {
    path: "/export",
    Component: Export,
  },
  {
    path: "/instructions",
    Component: Instructions,
  },
]);
