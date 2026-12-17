import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Steroids in Asthma: What Really Matters | Dr. Kedar Hibare | Lung Focus",
  description: "Inhaled and oral steroids are not the same. Four key differences in dose, action and safety that every asthma patient should understand, explained by Dr. Kedar Hibare.",
  alternates: {
    canonical: '/blog/asthma-steroids',
  },
  openGraph: {
    title: "Steroids in Asthma: What Really Matters",
    description: "The four differences between inhaled and oral steroids in asthma treatment.",
    images: [
      {
        url: "/images/astma2.jpeg",
        width: 800,
        height: 533,
        alt: "Steroids in Asthma: What Really Matters",
      },
    ],
  },
};

export default function AsthmaSteroidsBlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>;
}
