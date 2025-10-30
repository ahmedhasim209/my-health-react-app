import React from 'react';
import NewsletterForm from '../NewsletterForm';
import { useTranslation } from "react-i18next";

export default function NewsletterStyle5({ title }) {
  const { t } = useTranslation();
  return (
    <div className="cs_newsletter cs_style_5">
      <h2 className="cs_newsletter_title">{title}</h2>
      <NewsletterForm
        btnText={t("home.blog_details_sidebar_newslatter_btn")}
        btnArrowUrl="/images/icons/arrow_white.svg"
      />
    </div>
  );
}
