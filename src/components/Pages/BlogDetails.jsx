import React from 'react';
import { Link } from 'react-router-dom';
import Section from '../Section';
import Breadcrumb from '../Breadcrumb';
import BannerSectionStyle9 from '../Section/BannerSection/BannerSectionStyle9';
import { Icon } from '@iconify/react';
import Spacing from '../Spacing';
import Post from '../Post';
import Sidebar from '../Sidebar';
import AuthorWidget from '../Widget/AuthorWidget';
import CommentsWidget from '../Widget/CommentsWidget';
import ReplyWidget from '../Widget/ReplyWidget';
import { pageTitle } from '../../helpers/PageTitle';
import { useTranslation } from "react-i18next";


const tags = (t) => [
  { tag: t("home.doctor_category_emergency"), href: '/blog/blog-details' },
  { tag: t("home.doctor_category_pediatric"), href: '/blog/blog-details' },
  { tag: t("home.doctor_category_cardiology"), href: '/blog/blog-details' },
  { tag: t("home.doctor_category_psychiatry"), href: '/blog/blog-details' },
  { tag: t("home.doctor_category_others"), href: '/blog/blog-details' },
];
const relatedBlog =(t)=> [
  {
    title: t("home.blogData_title1"),
    thumbUrl: '/images/blog/post_1.jpeg',
    date: t("home.blogData_date1"),
    btnText: t("home.btnText"),
    href: '/blog/blog-details',
  },
  {
    title: t("home.blogData_title2"),
    thumbUrl: '/images/blog/post_2.jpeg',
    date: t("home.blogData_date2"),
    btnText: t("home.btnText"),
    href: '/blog/blog-details',
  },
  {
    title: t("home.blogData_title3"),
    thumbUrl: '/images/blog/post_3.jpeg',
    date: t("home.blogData_date3"),
    btnText: t("home.btnText"),
    href: '/blog/blog-details',
  },
];

export default function BlogDetails() {
  const { t } = useTranslation();
  pageTitle('Blog Details');
  return (
    <>
      <Section topMd={170} bottomMd={54} bottomLg={54}>
        <Breadcrumb title={t("home.blog_details_title")} />
      </Section>
      <div className="container">
        <div className="cs_blog_details_info">
          <div className="cs_blog_details_info_left">
            <div className="cs_blog_details_tags">
              {tags(t).map((item, index) => (
                <Link key={index} to={item.href}>
                  {item.tag}
                </Link>
              ))}
            </div>
            <div className="cs_blog_details_date">
              {t("home.blog_details_date")}
            </div>
          </div>
          <div className="cs_social_links_wrap">
            <h2>{t("home.blog_details_share")}</h2>
            <div className="cs_social_links">
              <Link to="/">
                <Icon icon="fa-brands:facebook-f" />
              </Link>
              <Link to="/">
                <Icon icon="fa-brands:linkedin-in" />
              </Link>
              <Link to="/">
                <Icon icon="fa-brands:twitter" />
              </Link>
            </div>
          </div>
        </div>
        <Spacing md="55" />
        <img
          src="/images/blog/blog_details_1.jpeg"
          alt="Blog Details"
          className="w-100 cs_radius_20"
        />
        <Spacing md="90" lg="50" />
        <div className="row">
          <div className="col-lg-8">
            <div className="cs_blog_details">
              <h2>{t("home.blog_details_head")}</h2>
              <p>
                {t("home.blog_details_desc")}
              </p>
              <ol>
                <li>
                  <b>{t("home.blog_details_Anxiety1")}</b>
                  <br />
                  {t("home.blog_details_Anxiety_desc1")}
                </li>
               <li>
                  <b>{t("home.blog_details_Anxiety2")}</b>
                  <br />
                  {t("home.blog_details_Anxiety_desc2")}
                </li>
               <li>
                  <b>{t("home.blog_details_Anxiety3")}</b>
                  <br />
                  {t("home.blog_details_Anxiety_desc3")}
                </li>
               <li>
                  <b>{t("home.blog_details_Anxiety4")}</b>
                  <br />
                  {t("home.blog_details_Anxiety_desc4")}
                </li>
               <li>
                  <b>{t("home.blog_details_Anxiety5")}</b>
                  <br />
                  {t("home.blog_details_Anxiety_desc5")}
                </li>
               <li>
                  <b>{t("home.blog_details_Anxiety6")}</b>
                  <br />
                  {t("home.blog_details_Anxiety_desc6")}
                </li>
              </ol>
              <p>
                {t("home.blog_details_Anxiety_poem1")}
              </p>
              <p>
                {t("home.blog_details_Anxiety_poem2")}
              </p>
              <p>
                {t("home.blog_details_Anxiety_poem3")}
              </p>
              <blockquote
                style={{
                  backgroundImage: 'url("/images/blog/blog_details_2.jpg")',
                }}
              >
                <p>
                  “{t("home.blog_details_blockquote")}”
                </p>
              </blockquote>
              <h2>
                {t("home.blog_details_Strategies")}
              </h2>
              <p>
                {t("home.blog_details_Strategies_desc")}
              </p>
              <ul>
                <li>
                  <h3>{t("home.blog_details_Strategies1")}</h3>
                    {t("home.blog_details_Strategies_desc1")}
                </li>
                <li>
                  <h3>{t("home.blog_details_Strategies2")}</h3>
                  <p>{t("home.blog_details_Strategies_desc21")}</p>
                  <p>{t("home.blog_details_Strategies_desc22")}</p>
                  <p>{t("home.blog_details_Strategies_desc24")}</p>
                  <p>{t("home.blog_details_Strategies_desc23")}</p>
                </li>
                <li>
                  <h3>{t("home.blog_details_Strategies3")}</h3>
                  {t("home.blog_details_Strategies_desc3")}
                </li>
              </ul>
              <h2>{t("home.blog_details_Conclusion")}</h2>
              <p>
                {t("home.blog_details_Conclusion_desc1")}
              </p>
              <p>
                {t("home.blog_details_Conclusion_desc2")}
              </p>
            </div>
            <Spacing md="85" />
            <AuthorWidget
              imgUrl="/images/blog/author.png"
              name={t("home.blog_details_AuthorName")}
              description={t("home.blog_details_Author_desc")}
            />
            <Spacing md="110" />
            <CommentsWidget title={t("home.blog_details_Comments")} />
            <Spacing md="92" />
            <ReplyWidget title={t("home.blog_details_Leave_Reply")} />
          </div>
          <div className="col-lg-4">
            <Sidebar />
          </div>
        </div>
        <Spacing md="135" lg="100" />
        <h2 className="mb-0 cs_fs_40 cs_medium">{t("home.blog_details_Related_Articles")}</h2>
        <Spacing md="57" />
        <div className="row cs_gap_y_40">
          {relatedBlog(t)?.map((item, index) => (
            <div className="col-xl-4 col-md-6" key={index}>
              <Post {...item} />
            </div>
          ))}
        </div>
      </div>
      <Spacing md="200" xl="150" lg="110" />
      <Section className="cs_footer_margin_0">
        <BannerSectionStyle9
          title={t("home.Banner_title")}
          subTitle={t("home.Banner_Subtitle")}
          imgUrl="/images/doctors/banner_img_3.png"
        />
      </Section>
    </>
  );
}
