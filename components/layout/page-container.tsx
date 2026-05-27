import type { ReactNode } from "react";

type PageContainerProps = {
  children: ReactNode;
};

export function PageContainer({ children }: PageContainerProps) {
  return <main className="flex-1 px-4 py-6 lg:px-6">{children}</main>;
}
