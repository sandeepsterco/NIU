import NotFound from "@/app/not-found";
import InnerHead from "@/components/common/innerHead/InnerHead";
import apiFetch from "@/lib/api";
import '@/styles/inner.css'

export default async function ProgramInnerPageLayout({ children, params }: { children: React.ReactNode, params:Promise<{slug:string}> }) {
    const {slug} = await params;
    const {data, error} = await apiFetch(`programs`);

    if(error || !data.status){
        return <NotFound />;
    }

    const headData = data?.data?.detail;

    return (
        <main className="site_main">
            {/* <InnerHead headData={headData} /> */}
            {children}
        </main>
    )
}