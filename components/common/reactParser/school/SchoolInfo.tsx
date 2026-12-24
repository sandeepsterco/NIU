import { APPLY_NOW } from "@/config/config";
import { getAllInfo } from "@/lib/getValue";
import Link from "next/link";

export default async function SchoolInfo() {
    const infoData = await getAllInfo();

  return (
    <ul className="mail_info">
      <li>
        <Link href={`mailto:${infoData?.email.value}`}>
          <img src="/images/icons/hm-email-icon.svg" alt="icon" /> {infoData?.email.value}
        </Link>
      </li>
      <li>
        <Link href={`tel:${infoData?.phone.value?.replaceAll('-', '').trim()}`}>
          <img src="/images/icons/hm-call-icon.svg" alt="icon" />
          {infoData?.phone.value}
        </Link>
      </li>
      <li>
        <Link href={APPLY_NOW ?? '/'} className="btn_hovefct">
          Apply Now
        </Link>
      </li>
    </ul>
  );
}
