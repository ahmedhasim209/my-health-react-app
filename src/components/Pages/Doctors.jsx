import BannerSectionStyle5 from '../Section/BannerSection/BannerSectionStyle5';
import BannerSectionStyle4 from '../Section/BannerSection/BannerSectionStyle4';
import TeamSectionStyle2 from '../Section/TeamSection/TeamSectionStyle2';
import Section from '../Section';
import { pageTitle } from '../../helpers/PageTitle';
import { useTranslation } from "react-i18next";


const teamData = (t)=> [
  {
    imgUrl: '/images/doctors/doctor_1.jpeg',
    department: t("home.doctor_department1"),
    name: t("home.doctor_name1"),
    designation: t("home.doctor_designation1"),
    description:
      t("home.doctor_disc1"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
    category: t("home.doctor_category_cardiology"),
    href: '/doctors/doctor-details',
  },
  {
    imgUrl: '/images/doctors/doctor_2.jpeg',
    department: t("home.doctor_department1"),
    name: t("home.doctor_name2"),
    designation: t("home.doctor_designation2"),
    description:
      t("home.doctor_disc2"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
    category: t("home.doctor_category_emergency"),
    href: '/doctors/doctor-details',
  },
  {
    imgUrl: '/images/doctors/doctor_3.jpeg',
    department: t("home.doctor_department1"),
    name: t("home.doctor_name3"),
    designation: t("home.doctor_designation3"),
    description:
      t("home.doctor_disc3"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
    category: t("home.doctor_category_pediatric"),
    href: '/doctors/doctor-details',
  },
  {
    imgUrl: '/images/doctors/doctor_4.jpeg',
    department: t("home.doctor_department2"),
    name: t("home.doctor_name4"),
    designation: t("home.doctor_designation4"),
    description:
      t("home.doctor_disc4"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
    category: t("home.doctor_category_others"),
    href: '/doctors/doctor-details',
  },
  {
    imgUrl: '/images/doctors/doctor_5.jpeg',
    department: t("home.doctor_department2"),
    name: t("home.doctor_name5"),
    designation: t("home.doctor_designation5"),
    description:
      t("home.doctor_disc5"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
    category: t("home.doctor_category_cardiology"),
    href: '/doctors/doctor-details',
  },
  {
    imgUrl: '/images/doctors/doctor_6.jpeg',
    department: t("home.doctor_department2"),
    name: t("home.doctor_name6"),
    designation: t("home.doctor_designation6"),
    description:
      t("home.doctor_disc6"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
    category: t("home.doctor_category_psychiatry"),
    href: '/doctors/doctor-details',
  },
  {
    imgUrl: '/images/doctors/doctor_7.jpeg',
    department: t("home.doctor_department1"),
    name: t("home.doctor_name7"),
    designation: t("home.doctor_designation7"),
    description:
      t("home.doctor_disc7"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
    category: t("home.doctor_category_emergency"),
    href: '/doctors/doctor-details',
  },
  {
    imgUrl: '/images/doctors/doctor_8.jpeg',
    department: t("home.doctor_department1"),
    name: t("home.doctor_name8"),
    designation: t("home.doctor_designation8"),
    description:
      t("home.doctor_disc8"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
    category: t("home.doctor_category_others"),
    href: '/doctors/doctor-details',
  },
  {
    imgUrl: '/images/doctors/doctor_9.jpeg',
    department: t("home.doctor_department1"),
    name: t("home.doctor_name9"),
    designation: t("home.doctor_designation9"),
    description:
      t("home.doctor_disc9"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
    category: t("home.doctor_category_psychiatry"),
    href: '/doctors/doctor-details',
  },
  {
    imgUrl: '/images/doctors/doctor_10.jpeg',
    department: t("home.doctor_department3"),
    name: t("home.doctor_name10"),
    designation: t("home.doctor_designation10"),
    description:
      t("home.doctor_disc10"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
    category: t("home.doctor_category_others"),
    href: '/doctors/doctor-details',
  },
  {
    imgUrl: '/images/doctors/doctor_11.jpeg',
    department: t("home.doctor_department3"),
    name: t("home.doctor_name11"),
    designation: t("home.doctor_designation11"),
    description:
      t("home.doctor_disc11"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
    category: t("home.doctor_category_emergency"),
    href: '/doctors/doctor-details',
  },
  {
    imgUrl: '/images/doctors/doctor_12.jpeg',
    department: t("home.doctor_department3"),
    name: t("home.doctor_name12"),
    designation: t("home.doctor_designation12"),
    description:
      t("home.doctor_disc12"),
    social: [
      { icon: 'fa6-brands:facebook-f', href: '/about' },
      { icon: 'fa6-brands:linkedin-in', href: '/about' },
      { icon: 'fa6-brands:twitter', href: '/about' },
    ],
    category: t("home.doctor_category_pediatric"),
    href: '/doctors/doctor-details',
  },
];

export default function Doctors() {
  const { t } = useTranslation();
  pageTitle('Doctors');
  return (
    <>
      <BannerSectionStyle5
        bgUrl="/images/doctors/banner_bg.jpeg"
        imgUrl="/images/doctors/banner_img.png"
        title={t("home.doctors_Banner_title")}
        subTitle={t("home.doctors_Banner_subTitle")}
      />
      <Section topMd={65} bottomMd={200} bottomLg={150} bottomXl={110}>
        <TeamSectionStyle2 data={teamData(t)} />
      </Section>
      <Section className="cs_footer_margin_0">
        <BannerSectionStyle4
          bgUrl="images/doctors/banner_bg_2.jpg"
          title={t("home.doctors_Banner_title")}
          subTitle={t("home.doctors_Banner_subTitle")}
        />
      </Section>
    </>
  );
}
