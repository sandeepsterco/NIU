import ReactParserDynamic from "@/components/common/reactParser/ReactParserDynamic";
import apiFetch from "@/lib/api"
import NotFound from '@/app/not-found';
import '@/styles/soet.css';

export default async function DepartmentHomePage({params, searchParams}:{params:Promise<{school:string}>; searchParams:Promise<{search?:string; duration?:string; school?:string;}>}) {
    const {...resolvedSearchParams} = await searchParams;
    const {school} = await params;
    const {data, error} = await apiFetch(`school/${school}`);

    if(error || !data.status) {
        return <NotFound />
    }

    const cmsData = data?.data?.cms ?? {};
    const modularData = data?.data?.modular ?? {};
    const schoolId = data?.data?.id || null;

    const combineHTML = Object.values(cmsData).join('');


    return (
        <>
            <ReactParserDynamic html={combineHTML} data={data} searchParams={resolvedSearchParams} params={school} schoolId={schoolId} />
        </>
    )
}