// src/routes/AppRouter.jsx
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ROUTES } from "../constants/routes";
import VaultPage from "../pages/VaultPage";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.vault} element={<VaultPage />} />
      </Routes>
    </BrowserRouter>
  );
}
