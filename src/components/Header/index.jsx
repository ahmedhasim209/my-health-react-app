import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";

export default function Header({ logoSrc, variant }) {
  const [isSticky, setIsSticky] = useState(false);
  const [mobileToggle, setMobileToggle] = useState(false);
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`cs_site_header cs_style1 cs_sticky_header ${
        mobileToggle ? "cs_mobile_toggle_active" : ""
      } ${variant} ${isSticky ? "cs_active_sticky" : ""}`}
    >
      <div className="cs_main_header">
        <div className="container">
          <div className="cs_main_header_in">
            {/* Logo */}
            <div className="cs_main_header_left">
              <Link className="cs_site_branding" to="/">
                <img src={logoSrc} alt="Logo" />
              </Link>
            </div>

            {/* Navigation */}
            <nav className="cs_nav">
              <ul
                className={`${
                  mobileToggle ? "cs_nav_list cs_active" : "cs_nav_list"
                }`}
              >
                <li>
                  <Link to="/">{t("home.homePage")}</Link>
                </li>
                <li>
                  <Link to="/about">{t("home.about")}</Link>
                </li>
                <li>
                  <Link to="/doctors">{t("home.doctors")}</Link>
                </li>
                <li>
                  <Link to="/blog">{t("home.blog")}</Link>
                </li>
                <li>
                  <Link to="/contact">{t("home.contact")}</Link>
                </li>

                {/* ✅ Move Language Switcher INSIDE the nav list */}
                <li className="cs_lang_switcher_item">
                  <LanguageSwitcher />
                </li>
              </ul>

              {/* ✅ Toggle button */}
              <span
  className={`cs_menu_toggle ${i18n.dir() === "rtl" ? "rtl" : "ltr"} ${
    mobileToggle ? "cs_teggle_active" : ""
  }`}
  onClick={() => setMobileToggle(!mobileToggle)}
>
  <span></span>
</span>

            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
