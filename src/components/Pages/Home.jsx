import React from 'react';
import Hero from '../Hero';
import AboutSection from '../Section/AboutSection';
import BrandsSection from '../Section/BrandsSection';
import Banner from '../Section/BannerSection';
import Section from '../Section';
import FeaturesSection from '../Section/FeaturesSection';
import TestimonialSection from '../Section/TestimonialSection';
import BlogSection from '../Section/BlogSection';
import AppointmentSection from '../Section/AppointmentSection';
import FaqSection from '../Section/FaqSection';
import AwardSection from '../Section/AwardSection';
import DepartmentSection from '../Section/DepartmentSection';
import { pageTitle } from '../../helpers/PageTitle';
import { useTranslation } from "react-i18next";


const featureListData = (t) => [
  {
    iconSrc: '/images/home_1/compassion.svg',
    title: t("home.Compassion_title"),
    subTitle:
      t("home.Compassion_subTitle"),
  },
  {
    iconSrc: '/images/home_1/excellence.svg',
    title: t("home.Excellence"),
    subTitle:
      t("home.Excellence_subTitle"),
  },
  {
    iconSrc: '/images/home_1/integrity.svg',
    title: t("home.Integrity"),
    subTitle: t("home.Integrity_subTitle"),
  },
  {
    iconSrc: '/images/home_1/respect.svg',
    title: t("home.Respect"),
    subTitle:
      t("home.Respect_subTitle"),
  },
  {
    iconSrc: '/images/home_1/teamwork.svg',
    title: t("home.Teamwork"),
    subTitle:
      t("home.Teamwork_subTitle"),
  },
];
const brandData = [
  { imgUrl: 'images/brand_1.png', imgAlt: 'Brand' },
  { imgUrl: 'images/brand_2.png', imgAlt: 'Brand' },
  { imgUrl: 'images/brand_3.png', imgAlt: 'Brand' },
  { imgUrl: 'images/brand_4.png', imgAlt: 'Brand' },
  { imgUrl: 'images/brand_5.png', imgAlt: 'Brand' },
  { imgUrl: 'images/brand_6.png', imgAlt: 'Brand' },
  { imgUrl: 'images/brand_7.png', imgAlt: 'Brand' },
  { imgUrl: 'images/brand_8.png', imgAlt: 'Brand' },
];
const faqData = (t) => [
  {
    title: t("home.faq1"),
    content:
      t("home.faq_ans"),
  },
  {
    title:t("home.faq2"),
    content:
      t("home.faq_ans"),
  },
  {
    title:t("home.faq3"),
    content:
      t("home.faq_ans"),
  },
  {
    title: t("home.faq4"),
    content:
      t("home.faq_ans"),
  },
  {
    title:t("home.faq5"),
    content:
      t("home.faq_ans"),
  },
];
const blogData = (t)=> [
  {
    title: t("home.yoga"),
    thumbUrl: 'images/home_1/post_1.jpg',
    date: t("home.yoga_date"),
    btnText: t("home.btnText"),
    href: '/blog/blog-details',
    socialShare: true,
  },
  {
    title: t("home.healthy"),
    thumbUrl: 'images/home_1/post_2.jpg',
    date: t("home.healthy_date"),
    btnText: t("home.btnText"),
    href: '/blog/blog-details',
    socialShare: true,
  },
  {
    title: t("home.Cancer"),
    thumbUrl: 'images/home_1/post_3.jpg',
    date: t("home.Cancer_date"),
    btnText: t("home.btnText"),
    href: '/blog/blog-details',
    socialShare: true,
  },
];
const awardData = (t) => [
  {
    title: t("home.Malcolm"),
    subTitle:
      t("home.Malcolm_disc"),
    iconUrl: 'images/icons/award.svg',
  },
  {
    title: t("home.HIMSS"),
    subTitle:
     t("home.HIMSS_disc"),
    iconUrl: 'images/icons/award.svg',
  },
  {
    title: t("home.Healthgrades"),
    subTitle:
      t("home.Healthgrades_disc"),
    iconUrl: 'images/icons/award.svg',
  },
  {
    title: t("home.Commission"),
    subTitle:
      t("home.Commission_disc"),
    iconUrl: 'images/icons/award.svg',
  },
];
const departmentData = (t)=> [
  {
    title: t("home.Emergency"),
    iconUrl: 'images/home_1/department_icon_1.png',
    href: '/departments/department-details',
  },
  {
    title: t("home.Pediatric"),
    iconUrl: 'images/home_1/department_icon_2.png',
    href: '/departments/department-details',
  },
  {
    title: t("home.Gynecology"),
    iconUrl: 'images/home_1/department_icon_3.png',
    href: '/departments/department-details',
  },
  {
    title: t("home.Cardiology"),
    iconUrl: 'images/home_1/department_icon_4.png',
    href: '/departments/department-details',
  },
  {
    title: t("home.Neurology"),
    iconUrl: 'images/home_1/department_icon_5.png',
    href: '/departments/department-details',
  },
  {
    title: t("home.Psychiatry"),
    iconUrl: 'images/home_1/department_icon_6.png',
    href: '/departments/department-details',
  },
];

export default function Home() {
  const { t } = useTranslation();

  pageTitle('Home');
  return (
    <>
      <Hero
        title={t("home.title")}
        subTitle={t("home.subtitle")}
        bgUrl="/images/home_1/hero_bg.jpeg"
        imgUrl="/images/home_1/hero_img.png"
        videoBtnText={t("home.videoBtnText")}
        videoUrl="https://www.youtube.com/embed/VcaAVWtP48A"
        infoList={[
          {
            title: t("home.Hotline"),
            subTitle: '123-456-7890',
            iconUrl: '/images/contact/icon_1.svg',
          },
          {
            title: t("home.Ambulance"),
            subTitle: '876-256-876',
            iconUrl: '/images/icons/ambulance.svg',
          },
          {
            title: t("home.location"),
            subTitle: t("home.address"),
            iconUrl: '/images/icons/pin.svg',
          },
        ]}
        btnText={t("home.book_now")}
        btnUrl="/appointments"
      />
      {/* Start Feature Section */}
      <Section
        topMd={185}
        topLg={140}
        topXl={100}
        bottomMd={185}
        bottomLg={140}
        bottomXl={100}
      >
        <FeaturesSection sectionTitle={t("home.Values")} data={featureListData(t)} />
      </Section>
      {/* End Feature Section */}
      {/* Start About Section */}
      <Section>
        <AboutSection
          imgUrl="/images/home_1/abouts.jpg"
          spiningImgUrl="/images/home_1/about_mini.svg"
          title={t("home.About_title")}
          subTitle={t("home.About_subTitle")}
          featureList={[
            {
              featureListTitle:
                t("home.featureListTitle"),
              featureListSubTitle:
                t("home.featureListSubTitle"),
            },
          ]}
        />
      </Section>
      {/* End About Section */}
      {/* Start Departments Section */}
      <Section topMd={185} topLg={150} topXl={110}>
        <DepartmentSection
          sectionTitle={t("home.Departments")}
          bgUrl="images/home_1/hero_bg.jpeg"
          data={departmentData(t)}
        />
      </Section>
      {/* End Departments Section */}
      {/* Start Award Section */}
      <Section topMd={185} topLg={140} topXl={100}>
        <AwardSection sectionTitle={t("home.Departments")} data={awardData(t)} />
      </Section>
      {/* End Award Section */}
      {/* Start Testimonial */}
      <Section
        topMd={185}
        topLg={140}
        topXl={100}
        bottomMd={200}
        bottomLg={150}
        bottomXl={110}
      >
        <TestimonialSection
          sectionTitle={t("home.Testimonial_title")}
          sectionTitleDown={t("home.Testimonial_subTitle")}
        />
      </Section>
      {/* End Testimonial */}
      {/* Start Banner Section */}
      <Section>
        <Banner
          bgUrl="images/home_1/hero_bg.jpeg"
          imgUrl="images/home_1/cta_img.png"
          title={t("home.Banner_title")}
          subTitle={t("home.Banner_Subtitle")}
        />
      </Section>
      {/* End Banner Section */}
      {/* Start Blog Section */}
      <Section topMd={190} topLg={145} topXl={105}>
        <BlogSection
          sectionTitle={t("home.Blog")}
          sectionTitleUp={t("home.Blog_subtitle")}
          data={blogData(t)}
        />
      </Section>
      {/* End Blog Section */}
      {/* Start Appointment Section */}
      <Section topMd={190} topLg={145} topXl={105} id="appointment">
        <AppointmentSection
          sectionTitle={t("home.Appointment")}
          sectionTitleUp={t("home.BOOK")}
          imgUrl="/images/home_1/appointment.jpg"
        />
      </Section>
      {/* End Appointment Section */}
      {/* Start FAQ Section */}
      <Section topMd={190} topLg={145} topXl={105}>
        <FaqSection
          data={faqData(t)}
          sectionTitle={t("home.Faq_title2")}
          sectionTitleUp={t("home.Faq_title1")}
        />
      </Section>
      {/* End FAQ Section */}
      {/* Start Brand Section */}
      <Section
        topMd={200}
        topLg={150}
        topXl={110}
        bottomMd={200}
        bottomLg={150}
        bottomXl={110}
      >
        <BrandsSection data={brandData} />
      </Section>
      {/* End Brand Section */}
    </>
  );
}
