import InnerHead from "@/components/common/innerHead/InnerHead";
import apiFetch from "@/lib/api";
import ComingSoon from "@/components/common/comingSoon/ComingSoon";
import MainWrapper from "@/components/layouts/MainWrapper";
import { notFound } from "next/navigation";
import '@/styles/inner.css'

export default async function InnerPageLayout({ children, params }:Readonly< { children: React.ReactNode, params:any }>) {
    const {slug} = await params;

    const [{data, error}, {data:moduleData, error:moduleError}] = await Promise.all([
        apiFetch(`cms/leadership`),
        apiFetch(`module/leadership/${slug}`),
    ]);

    if(error || !data.status || moduleError || !moduleData.status) notFound();

    const headData = data?.data;

    const combinedHtml = Object.values(moduleData.data.cms ?? {}).join('').trim();

    return (
        <MainWrapper>
            <InnerHead title={headData.page_title || headData.tab_title || ""} description={headData.description || headData.page_description || ''} />
            {!combinedHtml ? <ComingSoon /> : children}
        </MainWrapper>
    )
}