import React from 'react';
import BannerSectionStyle9 from '../Section/BannerSection/BannerSectionStyle9';
import Section from '../Section';
import BlogSectionStyle2 from '../Section/BlogSection/BlogSectionStyle2';
import Breadcrumb from '../Breadcrumb';
import { pageTitle } from '../../helpers/PageTitle';
import { useTranslation } from "react-i18next";


const blogData = (t) => [
  {
    title: t("home.blogData_title1"),
    thumbUrl: 'images/blog/post_1.jpeg',
    date: t("home.blogData_date1"),
    btnText: t("home.btnText"),
    href: '/blog/blog-details',
    socialShare: true,
  },
  {
    title: t("home.blogData_title2"),
    thumbUrl: 'images/blog/post_2.jpeg',
    date: t("home.blogData_date2"),
    btnText: t("home.btnText"),
    href: '/blog/blog-details',
    socialShare: true,
  },
  {
    title: t("home.blogData_title3"),
    thumbUrl: 'images/blog/post_3.jpeg',
    date: t("home.blogData_date3"),
    btnText: t("home.btnText"),
    href: '/blog/blog-details',
    socialShare: true,
  },
  {
    title: t("home.blogData_title4"),
    thumbUrl: 'images/blog/post_4.jpeg',
    date: t("home.blogData_date4"),
    btnText: t("home.btnText"),
    href: '/blog/blog-details',
    socialShare: true,
  },
  {
    title: t("home.blogData_title5"),
    thumbUrl: 'images/blog/post_5.jpeg',
    date: t("home.blogData_date5"),
    btnText: t("home.btnText"),
    href: '/blog/blog-details',
    socialShare: true,
  },
  {
    title: t("home.blogData_title6"),
    thumbUrl: 'images/blog/post_6.jpeg',
    date: t("home.blogData_date6"),
    btnText: t("home.btnText"),
    href: '/blog/blog-details',
    socialShare: true,
  },
  {
    title: t("home.blogData_title7"),
    thumbUrl: 'images/blog/post_7.jpeg',
    date: t("home.blogData_date7"),
    btnText: t("home.btnText"),
    href: '/blog/blog-details',
    socialShare: true,
  },
  {
    title: t("home.blogData_title8"),
    thumbUrl: 'images/blog/post_8.jpeg',
    date: t("home.blogData_date8"),
    btnText: t("home.btnText"),
    href: '/blog/blog-details',
    socialShare: true,
  },
  {
    title: t("home.blogData_title9"),
    thumbUrl: 'images/blog/post_9.jpg',
    date: t("home.blogData_date9"),
    btnText: t("home.btnText"),
    href: '/blog/blog-details',
    socialShare: true,
  },
];

export default function Blog() {
  const { t } = useTranslation();
  pageTitle('Blog');
  return (
    <>
      <Section topMd={170} bottomMd={96} bottomLg={70}>
        <Breadcrumb title={t("home.blog_title")} />
      </Section>
      <Section bottomMd={200} bottomLg={150} bottomXl={110}>
        <BlogSectionStyle2 data={blogData(t)} />
      </Section>
      <Section className="cs_footer_margin_0">
        <BannerSectionStyle9
          title={t("home.doctors_Banner_title")}
          subTitle={t("home.doctors_Banner_subTitle")}
          imgUrl="/images/doctors/banner_img_3.png"
        />
      </Section>
    </>
  );
}
