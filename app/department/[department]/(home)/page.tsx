import ReactParserDynamic from "@/components/common/reactParser/ReactParserDynamic";
import apiFetch from "@/lib/api"
import '@/styles/dept.css';
import { notFound } from "next/navigation";

export default async function DepartmentHomePage({params, searchParams}:{params:Promise<{department:string}>; searchParams:Promise<{search?:string; duration?:string; school?:string;}>}) {
    const {...resolvedSearchParams} = await searchParams;
    const {department} = await params;
    const {data, error} = await apiFetch(`module/departments/${department}`);

    if(error || !data.status) notFound();

    const cmsData = data?.data?.cms ?? {};
    const modularData = data?.data?.modular ?? {};
    const schoolId = data?.data?.id || null;

    const combineHTML = Object.values(cmsData).join('');


    return (
        <>
            <ReactParserDynamic html={combineHTML} data={data} searchParams={resolvedSearchParams} params={department} schoolId={schoolId} />
        </>
    )
}