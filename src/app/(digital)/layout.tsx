import Shell from "@/components/site/Shell";

/** Every digital page: Azuma Digital Solutions chrome, gold accent instead of teal. */
export default function DigitalLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Shell side="digital">{children}</Shell>;
}
