import Shell from "@/components/site/Shell";

/** Every finance page: Azuma Financial & Tax Solutions chrome. Nothing here links to the digital side. */
export default function FinanceLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Shell side="finance">{children}</Shell>;
}
