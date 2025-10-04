import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reservation",
};

/**
 * Layout component for the "Reservation" page.
 * It wraps the page content within a <section> tag
 * and includes an artificial loading delay.
 */
export default async function ReservationLayout({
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
  return <section>{children}</section>;
}
