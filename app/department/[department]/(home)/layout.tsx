import MainWrapper from "@/components/MainWrapper";

export default async function DepartmentLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ department: string }>;
}) {
  const { department } = await params; 

  return (
    <>
      {/* <SchoolHeader parentSlug="school" slug={school} customClass="school_header school_home_header" /> */}
      {children}
    </>
  );
}