import { Link } from "react-router-dom";

import SocialIcons from "./SocialIcons";

const Footer = () => (
  <footer className="page-x flex flex-wrap items-center justify-between gap-6 pb-10 pt-6 text-sm text-white/70">
    <p>© 2026 DIYB Studio, Tbilisi</p>
    <Link to="/island" className="transition-colors hover:text-cyan-300">
      Visit the island
    </Link>
    <SocialIcons />
  </footer>
);

export default Footer;
