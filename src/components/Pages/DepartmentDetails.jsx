import React from 'react';
import BannerSectionStyle7 from '../Section/BannerSection/BannerSectionStyle7';
import Section from '../Section';
import AppointmentSection from '../Section/AppointmentSection';
import BreadcrumbStyle2 from '../Breadcrumb/BreadcrumbStyle2';
import AboutSectionStyle2 from '../Section/AboutSection/AboutSectionStyle2';
import FeaturesSectionStyle3 from '../Section/FeaturesSection/FeaturesSectionStyle3';
import TeamSectionStyle3 from '../Section/TeamSection/TeamSectionStyle3';
import { pageTitle } from '../../helpers/PageTitle';
import { useTranslation } from "react-i18next";

const featureData = (t)=> [
  {
    title: t("home.department_details_featureData_title1"),
    subTitle:
     t("home.department_details_featureData_subtitle1"),
    iconUrl: '/images/departments/icon_9.png',
  },
  {
    title: t("home.department_details_featureData_title2"),
    subTitle:
     t("home.department_details_featureData_subtitle2"),
    iconUrl: '/images/departments/icon_10.png',
  },
  {
    title: t("home.department_details_featureData_title3"),
    subTitle:
     t("home.department_details_featureData_subtitle3"),
    iconUrl: '/images/departments/icon_11.png',
  },
  {
    title: t("home.department_details_featureData_title4"),
    subTitle:
     t("home.department_details_featureData_subtitle4"),
    iconUrl: '/images/departments/icon_12.png',
  },
];

const doctorData = (t)=> [
  {
    imgUrl: '/images/departments/doctor_4.jpeg',
    name: t("home.department_details_teamsection_doctorData_name"),
    designation: t("home.department_details_teamsection_doctorData_designation"),
    description:
      t("home.department_details_teamsection_doctorData_desc"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
    availableUrl: '/',
    callUrl: '/',
    chatUrl: '/',
    btnText: t("home.department_details_teamsection_doctorData_btn"),
    btnUrl: '/appointments',
  },
  {
    imgUrl: '/images/departments/doctor_4.jpeg',
    name: t("home.department_details_teamsection_doctorData_name"),
    designation: t("home.department_details_teamsection_doctorData_designation"),
    description:
      t("home.department_details_teamsection_doctorData_desc"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
    availableUrl: '/',
    callUrl: '/',
    chatUrl: '/',
    btnText: t("home.department_details_teamsection_doctorData_btn"),
    btnUrl: '/appointments',
  },
  {
    imgUrl: '/images/departments/doctor_4.jpeg',
    name: t("home.department_details_teamsection_doctorData_name"),
    designation: t("home.department_details_teamsection_doctorData_designation"),
    description:
      t("home.department_details_teamsection_doctorData_desc"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
    availableUrl: '/',
    callUrl: '/',
    chatUrl: '/',
    btnText: t("home.department_details_teamsection_doctorData_btn"),
    btnUrl: '/appointments',
  },
  {
    imgUrl: '/images/departments/doctor_4.jpeg',
    name: t("home.department_details_teamsection_doctorData_name"),
    designation: t("home.department_details_teamsection_doctorData_designation"),
    description:
      t("home.department_details_teamsection_doctorData_desc"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
    availableUrl: '/',
    callUrl: '/',
    chatUrl: '/',
    btnText: t("home.department_details_teamsection_doctorData_btn"),
    btnUrl: '/appointments',
  },
];

export default function DepartmentDetails() {
  const { t } = useTranslation();
  pageTitle('Department Details');
  return (
    <>
      <BreadcrumbStyle2 />
      <Section topMd={135} topLg={100} topXl={100}>
        <AboutSectionStyle2
          title={t("home.department_details_title")}
          subTitle={t("home.department_details_subtitle")}
          imgUrl="/images/home_1/department-landing.jpg"
        />
      </Section>

      <Section topMd={170} topLg={145} topXl={90}>
        <FeaturesSectionStyle3
          sectionTitle={t("home.department_details_FeaturesSection_title")}
          sectionTitleUp={t("home.department_details_FeaturesSection_TitleUp")}
          data={featureData(t)}
        />
      </Section>
      <Section topMd={200} topLg={150} topXl={100}>
        <TeamSectionStyle3 sectionTitle={t("home.department_details_teamsection_title")} data={doctorData(t)} />
      </Section>

      {/* Start Appointment Section */}
      <Section
        topMd={190}
        topLg={145}
        topXl={105}
        bottomMd={190}
        bottomLg={145}
        bottomXl={110}
        id="appointment"
      >
        <AppointmentSection
          sectionTitle={t("home.Appointment")}
          sectionTitleUp={t("home.BOOK")}
          imgUrl="/images/home_1/appointment.jpg"
        />
      </Section>
      {/* End Appointment Section */}
      <Section className="cs_footer_margin_0">
        <BannerSectionStyle7
          imgUrl="/images/departments/banner_img_3.png"
          bgUrl="/images/departments/banner_bg_3.svg"
          title={t("home.Banner_title")}
          subTitle={t("home.Banner_Subtitle")}
        />
      </Section>
    </>
  );
}
