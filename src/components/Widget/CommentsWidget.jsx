import React from 'react';
import { Link } from 'react-router-dom';
import Spacing from '../Spacing';
import { Icon } from '@iconify/react';
import { useTranslation } from "react-i18next";


export default function CommentsWidget({ title }) {
  const { t } = useTranslation();
  return (
    <div id="comments" className="comments-area">
      <h2 className="comments-title cs-semi_bold cs_fs_24 cs_semibold mb-0">
        {title}
      </h2>
      <Spacing md="45" />
      <ol className="comment-list">
        <li className="comment">
          <div className="comment-body">
            <div className="comment-author vcard">
              <img
                className="avatar"
                src="/images/blog/avatar_1.png"
                alt="Author"
              />
              <Link to="/" className="url">
               {t("home.blog_details_Comment_name1")}
              </Link>
            </div>
            <div className="comment-meta">
              <Icon icon="fa6-solid:clock" />
              <Link to="/">{t("home.blog_details_Comment_date1")}</Link>
            </div>
            <p>
              {t("home.blog_details_Comment_comment1")}
            </p>
            <div className="reply">
              <Link className="comment-reply-link" to="/">
                {t("home.blog_details_Comment_reply")}
              </Link>
            </div>
          </div>
          <ol className="children">
            <li className="comment">
              <div className="comment-body">
                <div className="comment-author vcard">
                  <img
                    className="avatar"
                    src="/images/blog/avatar_2.png"
                    alt="Author"
                  />
                  <Link to="/" className="url">
                    {t("home.blog_details_Comment_name2")}
                  </Link>
                </div>
                <div className="comment-meta">
                  <Icon icon="fa6-solid:clock" />
                  <Link to="/">{t("home.blog_details_Comment_date2")}</Link>
                </div>
                <p>
                 {t("home.blog_details_Comment_comment2")}
                </p>
                <div className="reply">
                  <Link className="comment-reply-link" to="/">
                    {t("home.blog_details_Comment_reply")}
                  </Link>
                </div>
              </div>
            </li>
            {/* #comment-## */}
          </ol>
          {/* .children */}
        </li>
        {/* #comment-## */}
        <li className="comment">
          <div className="comment-body">
            <div className="comment-author vcard">
              <img
                className="avatar"
                src="/images/blog/avatar_3.png"
                alt="Author"
              />
              <Link to="/" className="url">
                {t("home.blog_details_Comment_name3")}
              </Link>
            </div>
            <div className="comment-meta">
              <Icon icon="fa6-solid:clock" />
              <Link to="/">{t("home.blog_details_Comment_date3")}</Link>
            </div>
            <p>
              {t("home.blog_details_Comment_comment3")}
            </p>
            <div className="reply">
              <Link className="comment-reply-link" to="/">
                {t("home.blog_details_Comment_reply")}
              </Link>
            </div>
          </div>
        </li>
        {/* #comment-## */}
      </ol>
      {/* .comment-list */}
    </div>
  );
}
