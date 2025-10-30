import React from 'react';
import { useTranslation } from "react-i18next";


export default function ContactForm() {
  const { t } = useTranslation();
  return (
    <div className="cs_contact_form cs_style_1 cs_white_bg cs_radius_30">
      <div className="row">
        <div className="col-lg-6">
          <label className="cs_input_label cs_heading_color">{t("home.contact_form_name")}</label>
          <input
            type="text"
            className="cs_form_field"
            placeholder={t("home.contact_form_name_placeholder")}
          />
          <div className="cs_height_42 cs_height_xl_25" />
        </div>
        <div className="col-lg-6">
          <label className="cs_input_label cs_heading_color">{t("home.contact_form_email")}</label>
          <input
            type="email"
            className="cs_form_field"
            placeholder="example@gmail.com"
          />
          <div className="cs_height_42 cs_height_xl_25" />
        </div>
        <div className="col-lg-12">
          <label className="cs_input_label cs_heading_color">{t("home.contact_form_subject")}</label>
          <input
            type="text"
            className="cs_form_field"
            placeholder={t("home.contact_form_subject_placeholder")}
          />
          <div className="cs_height_42 cs_height_xl_25" />
        </div>
        <div className="col-lg-12">
          <label className="cs_input_label cs_heading_color">{t("home.contact_form_Message")}</label>
          <textarea
            cols={30}
            rows={10}
            className="cs_form_field"
            placeholder={t("home.contact_form_Message_placeholder")}
            defaultValue={''}
          />
          <div className="cs_height_42 cs_height_xl_25" />
        </div>
        <div className="col-lg-12">
          <div className="cs_height_18" />
          <button className="cs_btn cs_style_1">
            <span>{t("home.booking_btn")}</span>
            <i>
              <img src="/images/icons/arrow_white.svg" alt="Icon" />
              <img src="/images/icons/arrow_white.svg" alt="Icon" />
            </i>
          </button>
        </div>
      </div>
    </div>
  );
}
