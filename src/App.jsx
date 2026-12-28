import { lazy, Suspense, useLayoutEffect } from "react";
import {
  Navigate,
  Outlet,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";

import DoorTransition from "./components/DoorTransition";
import Navbar from "./components/Navbar";
import { startLoading } from "./loading";
import {
  Contact,
  Government,
  Project,
  Projects,
  Services,
  Studio,
} from "./pages";

// The two 3D pages load their heavy code only when someone opens them, so
// Government and the other text pages stay light.
const Cosmos = lazy(() => import("./pages/Cosmos"));
const Island = lazy(() => import("./pages/Home"));

// While that code arrives, the loading door is up.
const Waiting = () => {
  useLayoutEffect(() => startLoading(), []);
  return <div className="min-h-screen bg-black" />;
};

const WithNav = () => (
  <>
    <Navbar />
    <Outlet />
  </>
);

const App = () => (
  <main>
    <Router basename={import.meta.env.BASE_URL}>
      {/* New page? Add its address to scripts/spa-fallback.mjs too. */}
      <Suspense fallback={<Waiting />}>
        <Routes>
          {/* The landing page hides and shows the nav bar by itself. */}
          <Route path="/" element={<Cosmos />} />
          <Route element={<WithNav />}>
            <Route path="/studio" element={<Studio />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<Project />} />
            <Route path="/government" element={<Government />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/island" element={<Island />} />
          </Route>
          <Route path="/about" element={<Navigate to="/studio" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <DoorTransition />
    </Router>
  </main>
);

export default App;
