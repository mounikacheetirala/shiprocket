import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import MainLayout from "./components/Layout/MainLayout";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import { pageRoutes } from "./routes";
import "./styles/layout.css";

/** Sends an old URL to its new one, keeping ?query and #hash. */
function Redirect({ to }: { to: string }) {
  const { search, hash } = useLocation();
  return <Navigate to={to + search + hash} replace />;
}

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shipping" element={<Home />} />
      </Route>

      {pageRoutes.map(({ path, element, aliases }) => [
        <Route key={path} path={path} element={element} />,
        ...aliases.map((from) => (
          <Route key={from} path={from} element={<Redirect to={path} />} />
        )),
      ])}

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
// https://shiprocket-seven.vercel.app