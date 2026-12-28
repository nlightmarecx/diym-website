import { useEffect } from "react";

import { finishLoading, firstScreen } from "../loading";
import Footer from "./Footer";

const SKY = `${import.meta.env.BASE_URL}space-background.webp`;

// The shared look of Studio, Services, Projects, Government and Contact: one
// dark starry background that stays put while the content moves over it. With
// `flush` the content starts at the very top, under the nav bar.
const SpacePage = ({ title, lang, flush, children }) => {
  useEffect(() => {
    const before = document.title;
    document.title = `${title} · DIYB Studio`;
    return () => {
      document.title = before;
    };
  }, [title]);
  useEffect(() => {
    firstScreen(SKY).then(finishLoading);
  }, []);

  return (
    <div
      lang={lang}
      className="relative isolate min-h-screen overflow-x-clip bg-black font-poppins text-white"
    >
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.65)), url(${SKY})`,
        }}
      />
      <div className={flush ? "pb-20" : "pb-20 pt-32 sm:pt-40"}>{children}</div>
      <Footer />
    </div>
  );
};

export default SpacePage;
