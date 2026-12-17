import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Appointment | Dr. Kedar Hibare",
  description: "Book a consultation with Dr. Kedar Hibare at Child Central, Koramangala, or SPARSH Hospital, Hennur Road, Bengaluru.",
  alternates: {
    canonical: '/book-appointment',
  },
};

export default function BookAppointmentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>;
}



