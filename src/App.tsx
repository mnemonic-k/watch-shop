import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import WatchDetails from "./pages/WatchDetails";
import NotFound from "./pages/NotFound";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import type { ReactElement } from "react";

export default function App(): ReactElement {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/watch/:id" element={<WatchDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
