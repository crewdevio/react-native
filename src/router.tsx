import { Route, Routes } from "react-router";
import { Home } from "./screens/home";

export function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}
