import React from 'react';
import BreadcrumbStyle2 from '../Breadcrumb/BreadcrumbStyle2';
import Section from '../Section';
import BannerSectionStyle9 from '../Section/BannerSection/BannerSectionStyle9';
import DoctorDetailsSection from '../Section/DoctorDetailsSection';
import AppointmentSectionStyle2 from '../Section/AppointmentSection/AppointmentSectionStyle2';
import { pageTitle } from '../../helpers/PageTitle';
import { useTranslation } from "react-i18next";


export default function DoctorDetails() {
  const { t } = useTranslation();
  pageTitle('Doctor Details');
  return (
    <>
      <BreadcrumbStyle2 />
      <Section bottomMd={190} bottomLg={150} bottomXl={110}>
        <DoctorDetailsSection
          bgUrl="/images/doctors/banner_bg.jpeg"
          imgUrl="/images/doctors/doctor_4.jpeg"
          name={t("home.doctor_name10")}
          department={t("home.Psychiatry")}
          designation={t("home.doctor_details_designation")}
          description={t("home.doctor_disc10")}
          social={[
            { icon: 'fa6-brands:facebook-f', href: '/about' },
            { icon: 'fa6-brands:linkedin-in', href: '/about' },
            { icon: 'fa6-brands:twitter', href: '/about' },
          ]}
          contactInfo={[
            { iconUrl: '/images/icons/call.svg', title: t("home.doctor_details_contactInfo_num") },
            {
              iconUrl: '/images/icons/envlope.svg',
              title: 'sarahlee@prohealth.com',
            },
          ]}
          contactInfoHeading={t("home.doctor_details_contactInfo")}
          schedules={[
            { day: t("home.doctor_details_schedule_day1"), time: t("home.doctor_details_schedule_time1") },
            { day: t("home.doctor_details_schedule_day2"), time: t("home.doctor_details_schedule_time2") },
            { day: t("home.doctor_details_schedule_day3"), time: t("home.doctor_details_schedule_time3") },
          ]}
          scheduleHeading={t("home.doctor_details_schedule")}
          degrees={[
            {
              title: t("home.doctor_details_Degrees_title1"),
              subTitle: t("home.doctor_details_Degrees_subTitle1"),
            },
            {
              title: t("home.doctor_details_Degrees_title2"),
              subTitle: t("home.doctor_details_Degrees_subTitle2"),
            },
            {
              title: t("home.doctor_details_Degrees_title3"),
              subTitle: t("home.doctor_details_Degrees_subTitle3"),
            },
          ]}
          degreesHeading={t("home.doctor_details_Degrees")}
          experiences={[
            {
              title:t("home.doctor_details_experiences_title1"),
            },
            {
              title:t("home.doctor_details_experiences_title2"),
            },
            {
              title:t("home.doctor_details_experiences_title3"),
            },
            {
              title:t("home.doctor_details_experiences_title4"),
            },
          ]}
          experiencesHeading={t("home.doctor_details_experiences")}
          awards={[
            { title: t("home.doctor_details_award_title1")},
            {
              title:t("home.doctor_details_award_title2"),
            },
          ]}
          awardHeading={t("home.doctor_details_award")}
        />
      </Section>
      <Section bottomMd={200} bottomLg={150} bottomXl={110}>
        <AppointmentSectionStyle2
          bgUrl="/images/home_2/appointment_bg.jpeg"
          imgUrl="/images/home_2/appointment_img.jpg"
          sectionTitle={t("home.Appointment")}
          sectionTitleUp={t("home.BOOK")}
        />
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
