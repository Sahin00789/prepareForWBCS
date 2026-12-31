import { DocsShell } from "@/components/DocsShell";

export default function ExamsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DocsShell>{children}</DocsShell>;
}
