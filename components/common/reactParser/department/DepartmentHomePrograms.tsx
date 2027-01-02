import type { IProgram } from "@/types";

export default async function DepartmentHomePrograms({
  programs,
}: {
  programs: IProgram[];
}) {
  if (programs?.length === 0) {
    return null;
  }

  return (
    <ul className="dept_wrap">
      {programs.map((program, idx) => (
        <li
          key={idx}
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="200"
        >
          <div className="dept_box">
            <div className="course_name">
              <span>{program.type}</span>
              <p dangerouslySetInnerHTML={{ __html: program.name }} />
            </div>
            <div className="left_btn btn_hovefct">
              <img src="/images/icons/left-errow.svg" alt="icon" />
            </div>
            <a href="#0" className="link_stretched"></a>
          </div>
        </li>
      ))}
    </ul>
  );
}
