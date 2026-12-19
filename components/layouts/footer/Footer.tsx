import apiFetch from "@/lib/api";
import type { IFooterData } from "@/types";
import "./footer.css";
import Link from "next/link";
import { getMenuHref, getMenuTarget } from "@/lib/menu";
import { getAllInfo } from "@/lib/getValue";

const MAIN_LINK_GROUPS = ["about-niu", "quick-links"];

export default async function Footer() {
  const [{ data: footerResponse }, info] = await Promise.all([
    apiFetch(`footer`),
    getAllInfo()
  ]);

  const footerData = (footerResponse?.footer as IFooterData[]) ?? [];

  return (
    <footer className="desktop">
      <div className="container-md">
        <div className="ftgrid">
          <div className="left_ftr">
            <figure>
              <img
                src="/images/footer-logo.webp"
                alt="footer-logo"
                className="img-fluid w-100"
              />
            </figure>
            <div className="ftcont_info">
              <p>Phone:</p>
              <a href="tel:+918745862200">{info.phone1?.value}</a>
              <a href="tel:+91120-4862200">(+91) 0120-4862200</a>
            </div>
            <div className="ftcont_info">
              <p>Email:</p>
              <a href="mailto:admissions@niu.edu.in">admissions@niu.edu.in</a>
              <a href="mailto:internationaladmissions@niu.edu.in">
                internationaladmissions@niu.edu.in
              </a>
            </div>
            <div className="social_link">
              <a href="#0">
                <img src="/images/icons/f.svg" alt="social media" />
              </a>
              <a href="#0">
                <img src="/images/icons/x.svg" alt="social media" />
              </a>
              <a href="#0">
                <img src="/images/icons/u.svg" alt="social media" />
              </a>
              <a href="#0">
                <img src="/images/icons/i.svg" alt="social media" />
              </a>
              <a href="#0">
                <img src="/images/icons/in.svg" alt="social media" />
              </a>
            </div>
          </div>

          <div className="right_ftr">
            {[...footerData]
              .sort((a, b) => a.display_order - b.display_order)
              .map((group) => (
                <div className="links" key={group.slug}>
                  <h5>{group.title}</h5>
                  {group.children?.map((link) => (
                    <Link
                      key={link.slug}
                      href={getMenuHref(link)}
                      className={
                        MAIN_LINK_GROUPS.includes(group.slug)
                          ? "main_link"
                          : undefined
                      }
                      {...getMenuTarget(link)}
                    >
                      {link.title}
                    </Link>
                  ))}
                </div>
              ))}
          </div>
        </div>
      </div>
      <div className="copyright">
        <div className="container">
          <ul>
            <li>Copyright © 2026 Noida International University</li>
            <li>
              Website Design and Development by{" "}
              <a href="https://www.stercodigitex.com/" target="_blank">
                {" "}
                Sterco Digitex
              </a>
            </li>
          </ul>
          <div className="input_group">
            <input type="text" placeholder="Enter Email to Subscribe" />
            <button type="submit">
              <img src="/images/icons/ftemail-icon.svg" alt="icon" />{" "}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
