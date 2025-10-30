import { Icon } from '@iconify/react';
import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from "react-i18next";


export default function SocialWidget() {
    const { t } = useTranslation();
  return (
    <div className="cs_social_links_wrap">
      <h2>{t("home.footer_social")}</h2>
      <div className="cs_social_links">
        <Link to="/">
          <Icon icon="fa-brands:facebook-f" />
        </Link>
        <Link to="/">
          <Icon icon="fa-brands:youtube" />
        </Link>
        <Link to="/">
          <Icon icon="fa-brands:linkedin-in" />
        </Link>
        <Link to="/">
          <Icon icon="fa-brands:twitter" />
        </Link>
        <Link to="/">
          <Icon icon="fa-brands:instagram" />
        </Link>
      </div>
    </div>
  );
}
