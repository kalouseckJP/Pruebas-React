import { useState } from "react";
import Column from "./layouts/Column";
import Header from "./layouts/Header";
import Sidebar from "./layouts/Sidebar";

import { Routes, Route } from "react-router-dom";
import WarThunder from "./pages/WarThunder";
import Pokedex from "./pages/Pokedex";
import Intro from "./pages/Intro";
import Review from "./pages/Review";
import Registro from "./pages/Registro";

export default function App() {
  const [sidebar, setSidebar] = useState(false);
  return (
    <div className="min-h-dvh flex flex-row w-full items-center justify-center bg-linear-to-br from-blue-800 from-30% via-indigo-900 via-70% to-violet-700 to-95%">
      <Header sidebarToggle={() => setSidebar((prev) => !prev)} />
      <Sidebar open={sidebar} />
      <Column>
        <Routes>
          <Route path="/" element={<Intro />} />
          <Route path="/WarThunder" element={<WarThunder />} />
          <Route path="/Pokedex" element={<Pokedex />} />
          <Route path="/Review" element={<Review />} />
          
          <Route path="/Registro" element={<Registro />} />
        </Routes>
      </Column>
    </div>
  );
}
