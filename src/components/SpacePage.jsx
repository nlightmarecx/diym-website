import { useEffect } from "react";

import Footer from "./Footer";

const base = import.meta.env.BASE_URL;

// The shared look of Studio, Services, Projects, Government and Contact: one
// dark starry background that stays put while the content moves over it.
const SpacePage = ({ title, lang, children }) => {
  useEffect(() => {
    const before = document.title;
    document.title = `${title} · DIYB Studio`;
    return () => {
      document.title = before;
    };
  }, [title]);

  return (
    <div
      lang={lang}
      className="relative isolate min-h-screen overflow-x-clip bg-black font-poppins text-white"
    >
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.65)), url(${base}space-background.jpg)`,
        }}
      />
      <div className="pb-20 pt-32 sm:pt-40">{children}</div>
      <Footer />
    </div>
  );
};

export default SpacePage;
