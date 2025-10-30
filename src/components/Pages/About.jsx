import React from 'react';
import BannerSectionStyle3 from '../Section/BannerSection/BannerSectionStyle3';
import BannerSectionStyle4 from '../Section/BannerSection/BannerSectionStyle4';
import Section from '../Section';
import DepartmentSectionStyle2 from '../Section/DepartmentSection/DepartmentSectionStyle2';
import FeaturesSectionStyle2 from '../Section/FeaturesSection/FeaturesSectionStyle2';
import FunFactSection from '../Section/FunFactSection';
import TeamSection from '../Section/TeamSection';
import GallerySection from '../Section/GallerySection';
import AwardSectionStyle2 from '../Section/AwardSection/AwardSectionStyle2';
import { pageTitle } from '../../helpers/PageTitle';
import { useTranslation } from "react-i18next";


const departmentData = (t)=> [
  {
    title: t("home.departmentData_title1"),
    subTitle: t("home.departmentData_Subtitle1"),
    iconUrl: '/images/icons/calendar_white.svg',
    href: '/departments/department-details',
  },
  {
    title: t("home.departmentData_title2"),
    subTitle: t("home.departmentData_Subtitle2"),
    iconUrl: '/images/icons/calendar_white.svg',
    href: '/departments/department-details',
  },
  {
    title: t("home.departmentData_title3"),
    subTitle: t("home.departmentData_Subtitle3"),
    iconUrl: '/images/icons/calendar_white.svg',
    href: '/departments/department-details',
  },
  {
    title: t("home.departmentData_title4"),
    subTitle: t("home.departmentData_Subtitle4"),
    iconUrl: '/images/icons/calendar_white.svg',
    href: '/departments/department-details',
  },
  {
    title: t("home.departmentData_title5"),
    subTitle: t("home.departmentData_Subtitle5"),
    iconUrl: '/images/icons/calendar_white.svg',
    href: '/departments/department-details',
  },
];

const featureListData = (t) => [
  {
    title: t("home.featureListData_title1"),
    subTitle:
      t("home.featureListData_subTitle1"),
    iconUrl: 'images/icons/professional.svg',
  },
  {
    title: t("home.featureListData_title2"),
    subTitle:
      t("home.featureListData_subTitle2"),
    iconUrl: 'images/icons/comprehensive.svg',
  },
  {
    title: t("home.featureListData_title3"),
    subTitle:
      t("home.featureListData_subTitle3"),
    iconUrl: 'images/icons/patient.svg',
  },
  {
    title: t("home.featureListData_title4"),
    subTitle:
      t("home.featureListData_subTitle4"),
    iconUrl: 'images/icons/facilities.svg',
  },
];

const funFactData = (t) => [
  { number: t("home.funFactData_num1"), title: t("home.funFactData_title1") },
  { number: t("home.funFactData_num2"), title: t("home.funFactData_title2") },
  { number: t("home.funFactData_num3"), title: t("home.funFactData_title3") },
  { number: t("home.funFactData_num4"), title: t("home.funFactData_title4") },
  { number: t("home.funFactData_num5"), title: t("home.funFactData_title5") },
];

const teamData = (t) => [
  {
    imgUrl: 'images/about/doctor_1.png',
    name: t("home.teamData_name1"),
    designation: t("home.teamData_designation1"),
    description: t("home.teamData_description1"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
  },
  {
    imgUrl: 'images/about/doctor_2.png',
    name: t("home.teamData_name2"),
    designation: t("home.teamData_designation2"),
    description: t("home.teamData_description2"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
  },
  {
    imgUrl: 'images/about/doctor_3.png',
    name: t("home.teamData_name3"),
    designation: t("home.teamData_designation3"),
    description: t("home.teamData_description3"),    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
  },
];

const galleryData = [
  { imgUrl: '/images/about/portfolio_2_lg.webp'},
  { imgUrl: '/images/about/portfolio_3_lg.webp'},
  { imgUrl: '/images/about/portfolio_1_lg.webp'},
  { imgUrl: '/images/about/portfolio_4_lg.webp'},
  { imgUrl: '/images/about/portfolio_5_lg.webp'},
];
const awardData = (t) => [
  {
    iconUrl: '/images/icons/award.svg',
    title: t("home.awardData_title1"),
  },
  { iconUrl: '/images/icons/award.svg', title: t("home.awardData_title2") },
  {
    iconUrl: '/images/icons/award.svg',
    title: t("home.awardData_title3"),
  },
  {
    iconUrl: '/images/icons/award.svg',
    title: t("home.awardData_title4"),
  },
];

export default function About() {
  const { t } = useTranslation();
  pageTitle('About');
  return (
    <>
      <BannerSectionStyle3
        bgUrl="/images/about/banner_bg.jpeg"
        imgUrl="/images/about/banner_img.png"
        title={t("home.about_hero")}
        subTitle={t("home.about_heroSub")}
      />
      <Section topMd={200} topLg={150} topXl={110}>
        <DepartmentSectionStyle2
          sectionTitle={t("home.Department_sectionTitle")}
          sectionTitleUp={t("home.Department_sectionTitleUp")}
          data={departmentData(t)}
        />
      </Section>
      <Section topMd={175} topLg={125} topXl={85} bottomMd={100} bottomLg={110}>
        <FeaturesSectionStyle2
          sectionTitle={t("home.Features_why_choose_us")}
          imgUrl="images/about/why_choose_us.jpg"
          data={featureListData(t)}
        />
      </Section>
      <Section>
        <FunFactSection
          bgUrl="images/about/fun_fact_bg.jpeg"
          data={funFactData(t)}
        />
      </Section>
      <Section topMd={190} topLg={145} topXl={105}>
        <TeamSection
          sectionTitle={t("home.Team_sectionTitle")}
          sectionTitleUp={t("home.sectionTitleUp")}
          data={teamData(t)}
        />
      </Section>
      <Section topMd={170} topLg={120} topXl={80}>
        <GallerySection
          sectionTitle= {t("home.Gallery_sectionTitle")}
          sectionTitleUp={t("home.Gallery_sectionTitleUp")}
          data={galleryData}
        />
      </Section>
      <Section
        topMd={190}
        topLg={145}
        topXl={105}
        bottomMd={200}
        bottomLg={150}
        bottomXl={110}
      >
        <AwardSectionStyle2
          sectionTitle={t("home.Award_sectionTitle")}
          sectionTitleUp={t("home.Award_sectionTitleUp")}
          sectionSubTitle={t("home.Award_sectionSubTitle")}
          data={awardData(t)}
        />
      </Section>
      <Section className="cs_footer_margin_0">
        <BannerSectionStyle4
          bgUrl="images/about/banner_bg_2.jpg"
          title={t("home.Banner_title")}
          subTitle={t("home.Banner_subTitle")}
          center
        />
      </Section>
    </>
  );
}
