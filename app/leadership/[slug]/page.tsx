import ReactParserDynamic from "@/components/common/reactParser/ReactParserDynamic";
import apiFetch from "@/lib/api";

export default async function LeadershipDetailPage({params}:{params:Promise<{slug:string}>}){
    const {slug} = await params;
    const {data, error} = await apiFetch(`module/leadership/${slug}`);

    const combinedHtml = Object.values(data.data.cms ?? {}).join('').trim();

    return(
        <ReactParserDynamic html={combinedHtml} />
    )
}