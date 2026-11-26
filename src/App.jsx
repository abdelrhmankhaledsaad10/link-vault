// src/App.jsx
import { useThemeSync } from "./hooks/useThemeSync";
import AppRouter from "./routes/AppRouter";

export default function App() {
  useThemeSync();
  return <AppRouter />;
}
