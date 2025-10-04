import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
};

/**
 * Layout component for the "About" page.
 * It wraps the page content within a <section> tag
 * and includes an artificial loading delay.
 * Layout for the "About" page.
 * Wraps content and adds an
 * artificial loading delay.
 */
export default async function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Artificial loading delay
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve("delay");
    }, 500);
  });
  // Page content wrapper
  return <section className="overflow-x-hidden">{children}</section>;
}
