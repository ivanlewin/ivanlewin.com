import { ToolMain, ToolShell, toolMetadata } from "@/components/tool-shell";

/** otp.ivanlewin.com */
export const metadata = toolMetadata("otp");

export default function OtpLayout({ children }: LayoutProps<"/[locale]/tools/otp">) {
  return (
    <ToolShell tool="otp">
      <ToolMain>{children}</ToolMain>
    </ToolShell>
  );
}
