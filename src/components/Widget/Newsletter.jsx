import React from 'react';
import NewsletterForm from '../NewsletterForm';
import { useTranslation } from "react-i18next";


export default function Newsletter({ title, subTitle }) {
  const { t } = useTranslation();
  return (
    <div className="cs_newsletter cs_style_1">
      <h2 className="cs_newsletter_title">{title}</h2>
      <div className="cs_newsletter_subTitle">{subTitle}</div>
      <NewsletterForm
        btnText={t("home.footer_Newsletter_btn")}
        btnArrowUrl="/images/icons/arrow_white.svg"
      />
    </div>
  );
}
