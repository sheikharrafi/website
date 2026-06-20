import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact - Curious Mind",
  description:
    "Get in touch with Curious Mind. Send a message, connect on social media, or reach out via email for collaborations, questions, or feedback.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
