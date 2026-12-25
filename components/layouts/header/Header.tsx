import Link from "next/link";
import SideMenu from "./sideMenu/SideMenu";
import HeaderWrapper from "./HeaderWrapper";
import { BASE_URL } from "@/config/config";
import apiFetch from "@/lib/api";
import type { IHeaderData } from "@/types";
import "./header.css";
import { HeaderContainer, ShowOn } from "@/components/common/header/HeaderParts";

const getHref = (item: IHeaderData) => item.overwrite_url || `/${item.slug}`;

const getTarget = (item: IHeaderData) =>
  item.target_blank ? { target: "_blank", rel: "noopener noreferrer" } : {};

export default async function Header() {
  const [{ data: headerResponse }] = await Promise.all([apiFetch(`header`)]);

  const headerData = (headerResponse?.header as IHeaderData[]) ?? [];
  // const sidebarData = (sidebarResponse as SidebarResponse)?.sidebar ?? [];

  return (
    <HeaderWrapper>
        <ShowOn page="inner">
          <div className="tolfree">
            <figure>
              <img src="/images/icons/header-call.svg" alt="icon" />
            </figure>
            <a href="tel:1800-102-1900">1800-102-1900</a>
          </div>
        </ShowOn>
      <div className="navbar-brand">
        <Link href={BASE_URL || "/"} className="main_logo">
          <img
            src="/images/niu-logo.webp"
            className="img-fluid color_logo"
            alt="Noida International University"
            fetchPriority="high"
          />
          <img
            src="/images/niu-white-logo.webp"
            className="img-fluid white_logo"
            alt="Noida International University"
            fetchPriority="high"
          />
        </Link>
        <Link href={BASE_URL || "/"} className="nac_logo">
          <img
            src="/images/header-naac-logo.webp"
            className="img-fluid color_logo"
            alt="naac logo"
          />
          <img
            src="/images/naac-logo-white.webp"
            className="img-fluid white_logo"
            alt="naac logo"
          />
        </Link>
      </div>
      <ul className="navbar_nav">
        {headerData.map((item) => {
          const hasChildren = item.children?.length > 0;

          return (
            <li
              key={item.slug}
              className={`nav-item${hasChildren ? " admison_menu" : ""}`}
            >
              <Link
                className="nav-link"
                href={getHref(item)}
                {...getTarget(item)}
              >
                {item.title}
                <ShowOn page="inner">
                  {!hasChildren && (
                    <img src="/images/icons/drop-icon.svg" alt="icon" />
                  )}
                </ShowOn>
              </Link>

              {hasChildren && (
                <div className="admsion_wrap">
                  <figure>
                    <img
                      src="/images/icons/adm-menubg.webp"
                      alt="adm bg image"
                      className="img-fluid w-100"
                    />
                    <figcaption>
                      <div className="top_menu">
                        <div className="heading">
                          Begin Your <span>Journey at NIU</span>
                        </div>

                        <ul className="adm_menu">
                          {item.children.map((child) => (
                            <li key={child.slug}>
                              <Link href={getHref(child)} {...getTarget(child)}>
                                <p
                                  dangerouslySetInnerHTML={{
                                    __html: child.title,
                                  }}
                                />
                                <img
                                  src="/images/icons/left-errow.svg"
                                  alt="icon"
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>

                        {/* Static for now */}
                        <ul className="btn_group">
                          <li>
                            <a href="#0" className="btn_hovefct aply_btn">
                              Apply For 2027
                            </a>
                          </li>
                          <li>
                            <a href="#0" className="btn_hovefct pdf_btn">
                              <img
                                src="/images/icons/pdf-icon.webp"
                                alt="icon"
                              />{" "}
                              Download Brochure{" "}
                            </a>
                          </li>
                        </ul>
                      </div>

                      {/* Static for now */}
                      <ul className="botm_menu">
                        <li>
                          <a href="#">Admission Process</a>
                        </li>
                        <li>
                          <a href="#">Apply for CUET counselling</a>
                        </li>
                        <li>
                          <a href="#">Student Reporting</a>
                        </li>
                        <li>
                          <a href="#">Guidelines & Policies</a>
                        </li>
                      </ul>
                    </figcaption>
                  </figure>
                </div>
              )}
            </li>
          );
        })}
        <ShowOn page="inner">
          <li className="nav-item">
            <a href="#0" className="nav-link hemburgure">
              <img src="/images/icons/hemburgure-icon.svg" alt="menu" />
            </a>
          </li>
        </ShowOn>
      </ul>
      <div className="hembugrside_menu">
        <div className="close_icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="17.785"
            height="17.785"
            viewBox="0 0 17.785 17.785"
          >
            <g transform="translate(0.531 0.531)">
              <line x2="23.651" transform="rotate(45)" strokeWidth="1.5"></line>
              <line
                x2="23.651"
                transform="translate(16.724 0) rotate(135)"
                strokeWidth="1.5"
              ></line>
            </g>
          </svg>
        </div>
        <ul className="mobmenu_top">
          <li className="mob_dropdown">
            <a href="javascript:void(0)">
              <span>Happenings</span>
              <img src="/images/icons/right-chevron.svg" alt="icon" />
            </a>
            <ul className="second_level">
              <li>
                <a href="news.php">News & Events</a>
              </li>
              <li>
                <a href="gallery.php">Gallery</a>
              </li>
            </ul>
          </li>

          <li>
            <a href="#0">Customers</a>
          </li>
          <li>
            <a href="contact-us.php">Contact</a>
          </li>
        </ul>
        <ul className="mobmenu_botm">
          <li>
            <a href="#0">Terms & Conditions</a>
          </li>
          <li>
            <a href="#0">Privacy Policy</a>
          </li>
          <li>
            <a href="#0">FAQ</a>
          </li>
        </ul>
      </div>
      <div className="opacity_bg"></div>
      <div className="search_form">
        <a
          href="javscript:void(0)"
          aria-label="search-close"
          className="search-close"
        >
          <img src="/images/icons/close-icon.webp" alt="icon" />
        </a>
        <div className="form-group">
          <input type="text" className="form-control" placeholder="Search..." />
          <input type="button" className="btn" />
        </div>
      </div>
      {/* <SideMenu /> */}
      {/* <?php include("include/side-menu.php"); ?> */}
    </HeaderWrapper>
  );
}
