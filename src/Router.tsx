import { BrowserRouter, Route, Routes } from "react-router";
import { Home } from "@/screens/Home.tsx";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
