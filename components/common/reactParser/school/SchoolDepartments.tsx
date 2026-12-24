import type { ISchoolDepartment } from "@/types";
import Link from "next/link";

export default async function SchoolDepartments({ data }: { data: ISchoolDepartment[] }) {

  if(!data?.length) return <></>;

  return (
    <ul className="dept_wrap">
        {data.map((department, idx)=>(
            <li key={idx} data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
                <div className="dept_box">
                    <p dangerouslySetInnerHTML={{__html:department.name}} />
                    <div className="left_btn btn_hovefct">
                        <img src="/images/icons/left-errow.svg" alt="icon" />
                    </div>
                    {department?.slug && (
                        <Link href={department.slug} className="link_stretched"></Link>
                    )}
                </div>
            </li>
        ))}
      
    </ul>
  );
}
