import React from 'react';
import BannerSectionStyle3 from '../Section/BannerSection/BannerSectionStyle3';
import AppointmentWithContactInfoSection from '../Section/AppointmentWithContactInfoSection';
import Section from '../Section';
import { pageTitle } from '../../helpers/PageTitle';
import { useTranslation } from "react-i18next";


export default function Appointments() {
  const { t } = useTranslation();
  pageTitle('Appointments');
  return (
    <>
      <BannerSectionStyle3
        bgUrl="/images/appointments/appointment_bg.jpeg"
        imgUrl="/images/appointments/banner_img.png"
        title={t("home.appointment_page_title")}
        subTitle={t("home.appointment_page_Subtitle")}
      />
      <Section
        topMd={200}
        topLg={150}
        topXl={110}
        bottomMd={200}
        bottomLg={150}
        bottomXl={110}
      >
        <AppointmentWithContactInfoSection />
      </Section>
    </>
  );
}
