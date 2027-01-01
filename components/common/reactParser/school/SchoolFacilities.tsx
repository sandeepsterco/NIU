import type { IFacilities } from "@/types";

export default async function SchoolFacilities({facilities}:{facilities:IFacilities[]}) {
  if(!facilities?.length) return null;

  return (
    <>
      {facilities.map((item, idx)=>(
        <div key={idx} className="panel">
            <figure>
                <img src={item.image} alt={item.title} className="img-fluid w-100" />
                {item?.title && (
                  <figcaption>
                    <h5>{item.title}</h5>
                </figcaption>
                )}
                
            </figure>
        </div>
      ))}
      
    </>
  );
}
