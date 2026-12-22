"use client";

import { usePathname } from "next/navigation";

const useIsHome = () => usePathname() === "/";

// home = container-fluid, inner = container-md
export function HeaderContainer({ children }: { children: React.ReactNode }) {
  const isHome = useIsHome();
  return (
    <div className={isHome ? "container-fluid" : "container-md"}>
      {children}
    </div>
  );
}

// children sirf us page type par render hote hain
export function ShowOn({
  page,
  children,
}: {
  page: "home" | "inner";
  children: React.ReactNode;
}) {
  const isHome = useIsHome();
  return (page === "home") === isHome ? <>{children}</> : null;
}