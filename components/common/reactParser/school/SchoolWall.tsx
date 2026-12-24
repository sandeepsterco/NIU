import { getAllInfo } from "@/lib/getValue";
import Link from "next/link";

export default async function SchoolWall() {
  const infoData = await getAllInfo();

  return (
    <div className="social_link" data-aos="fade-up" data-aos-duration="800" data-aos-delay="600">
      {infoData?.fb.value && (
        <Link href={infoData.fb.value}  target="_blank">
          <img src={infoData.fb.image ?? '/images/icons/f.svg'} alt="social media" />
        </Link>
      )}

      {infoData?.x.value && (
        <Link href={infoData.x.value}  target="_blank">
          <img src={infoData.x.image ?? '/images/icons/x.svg'} alt="social media" />
        </Link>
      )}

      {infoData?.yt.value && (
        <Link href={infoData.yt.value}  target="_blank">
          <img src={infoData.yt.image ?? '/images/icons/u.svg'} alt="social media" />
        </Link>
      )}

      {infoData?.insta.value && (
        <Link href={infoData.insta.value}  target="_blank">
          <img src={infoData.insta.image ?? '/images/icons/i.svg'} alt="social media" />
        </Link>
      )}

      {infoData?.in.value && (
        <Link href={infoData.in.value}  target="_blank">
          <img src={infoData.in.image ?? '/images/icons/in.svg'} alt="social media" />
        </Link>
      )}

    </div>
  );
}