import type { Metadata } from "next";
import BlogColumnClient from "@/components/BlogColumnClient";

export const metadata: Metadata = {
  title: "후한의원 칼럼 및 건강정보 | 후한의원 구미점",
  description:
    "후한의원 구미점의 여드름, 여드름흉터, 다이어트, 교통사고 후유증 및 한방 건강 정보 칼럼을 전해드립니다.",
  alternates: {
    canonical: "/about/column",
  },
  openGraph: {
    title: "후한의원 칼럼 및 건강정보 | 후한의원 구미점",
    description: "후한의원 구미점의 건강 정보와 치료 이야기 칼럼.",
    url: "https://homepage-five-chi.vercel.app/about/column",
  },
};

export default function BlogColumnPage() {
  return <BlogColumnClient />;
}
