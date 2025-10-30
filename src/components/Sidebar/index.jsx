import SideMenuWidget from '../Widget/SideMenuWidget';
import RecentPostWidget from '../Widget/RecentPostWidget';
import NewsletterStyle5 from '../Widget/NewsletterStyle5';
import { useTranslation } from "react-i18next";

const categoryData = (t)=> [
  {
    title: t("home.blog_details_sidebar_categoryData1"),
    url: '/',
  },
  {
    title: t("home.blog_details_sidebar_categoryData2"),
    url: '/',
  },
  {
    title: t("home.blog_details_sidebar_categoryData3"),
    url: '/',
  },
];
const recentPostData =(t)=> [
  {
    title: t("home.blog_details_sidebar_recentPostData_title1"),
    author: t("home.blog_details_sidebar_recentPostData_author1"),
    date: t("home.blog_details_sidebar_recentPostData_date1"),
    href: '/blog/blog-details',
  },
  {
    title: t("home.blog_details_sidebar_recentPostData_title2"),
    author: t("home.blog_details_sidebar_recentPostData_author2"),
    date: t("home.blog_details_sidebar_recentPostData_date2"),
    href: '/blog/blog-details',
  },
  {
    title: t("home.blog_details_sidebar_recentPostData_title3"),
    author: t("home.blog_details_sidebar_recentPostData_author3"),
    date: t("home.blog_details_sidebar_recentPostData_date3"),
    href: '/blog/blog-details',
  },
  {
    title: t("home.blog_details_sidebar_recentPostData_title4"),
    author: t("home.blog_details_sidebar_recentPostData_author4"),
    date: t("home.blog_details_sidebar_recentPostData_date4"),
    href: '/blog/blog-details',
  },
  {
    title: t("home.blog_details_sidebar_recentPostData_title5"),
    author: t("home.blog_details_sidebar_recentPostData_author5"),
    date: t("home.blog_details_sidebar_recentPostData_date5"),
    href: '/blog/blog-details',
  },
];

export default function Sidebar() {
  const { t } = useTranslation();
  return (
    <div className="cs_sidebar">
      <div className="cs_sidebar_item widget_categories">
        <SideMenuWidget title={t("home.blog_details_sidebar_categoryData_maintitle")} data={categoryData(t)} />
      </div>
      <div className="cs_sidebar_item">
        <RecentPostWidget title={t("home.blog_details_sidebar_recentPostData_maintitle")} data={recentPostData(t)} />
      </div>
      <div className="cs_sidebar_item widget_categories">
        <NewsletterStyle5 title={t("home.blog_details_sidebar_newslatter_title")} />
      </div>
    </div>
  );
}
