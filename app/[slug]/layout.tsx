import InnerHead from "@/components/common/innerHead/InnerHead";
import apiFetch from "@/lib/api";
import NotFound from "@/app/not-found"
import ComingSoon from "@/components/common/comingSoon/ComingSoon";
import '@/styles/inner.css'
import MainWrapper from "@/components/layouts/MainWrapper";

export default async function InnerPageLayout({ children, params }:Readonly< { children: React.ReactNode, params:any }>) {
    const {slug} = await params;

    const {data, error} = await apiFetch(`cms/${slug}`);

    if(error || !data.status){
        return <NotFound />;
    }

    const headData = data?.data

    return (
        <MainWrapper>
            <InnerHead title={headData.page_title || headData.tab_title || ""} description={headData.description || headData.page_description || ''} />
            {data.data.sections.length == 0 ? <ComingSoon /> : children}
        </MainWrapper>
    )
}