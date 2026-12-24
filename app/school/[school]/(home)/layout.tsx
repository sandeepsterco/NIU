import MainWrapper from "@/components/MainWrapper";

export default async function SchoolLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ school: string }>;
}) {
  const { school } = await params; 

  return (
    <>
      {/* <SchoolHeader parentSlug="school" slug={school} customClass="school_header school_home_header" /> */}
      {children}
    </>
  );
}