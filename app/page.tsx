import { Metadata } from "next";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "후한의원 구미점 | 여드름 · 여드름흉터 · 다이어트 · 피부미용 · 교통사고 입원실",
  description:
    "구미 후한의원 공식 홈페이지. 여드름, 여드름흉터 복원, 체질 맞춤 다이어트 한약, 피부미용 및 피부질환 한방 케어, 월·화·수·금 야간진료, 교통사고 1인 입원실 365일 운영.",
  keywords: [
    "후한의원 구미점",
    "구미여드름",
    "구미여드름흉터",
    "구미다이어트",
    "구미피부미용",
    "구미피부질환",
    "구미교통사고입원실",
    "구미한의원",
    "구미인동한의원",
    "구미입원실한의원",
  ],
  openGraph: {
    title: "후한의원 구미점 | 여드름 · 여드름흉터 · 다이어트 · 피부미용 · 교통사고 입원실",
    description:
      "구미 후한의원. 여드름, 여드름흉터, 다이어트 한약, 피부미용/피부질환, 365일 교통사고 1인 입원실.",
    url: "https://homepage-five-chi.vercel.app",
    siteName: "후한의원 구미점",
    locale: "ko_KR",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": "https://homepage-five-chi.vercel.app/#clinic",
  "name": "후한의원 구미점",
  "alternateName": "구미 후한의원",
  "image": "https://homepage-five-chi.vercel.app/images/logo.gif",
  "description":
    "구미 후한의원. 여드름, 여드름흉터 복원, 체질 맞춤 다이어트 한약, 피부미용 및 피부질환, 365일 교통사고 1인 입원실 운영.",
  "url": "https://homepage-five-chi.vercel.app",
  "telephone": "+82-54-474-1075",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "인동가산로 9-3 노블레스타워 4층",
    "addressLocality": "구미시",
    "addressRegion": "경상북도",
    "postalCode": "39225",
    "addressCountry": "KR",
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 36.107979,
    "longitude": 128.418515,
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Friday"],
      "opens": "10:30",
      "closes": "20:30",
      "description": "외래 진료 (야간진료, 점심시간 13:00-14:00)"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "10:00",
      "closes": "14:00",
      "description": "외래 진료 (점심시간 없음)"
    }
  ],
  "founder": { "@type": "Person", "name": "이언호", "jobTitle": "대표원장" },
  "sameAs": [
    "https://ipwon.vercel.app/",
    "https://gm.hooclinic.co.kr/",
    "https://www.instagram.com/hoogumi",
    "https://blog.naver.com/hoban2011902"
  ],
  "medicalSpecialty": [
    "Dermatology",
    "DietClinic",
    "KoreanMedicine",
    "PhysicalTherapy",
    "InpatientWard",
  ],
  "availableService": [
    { "@type": "MedicalProcedure", "name": "여드름 및 여드름흉터 치료" },
    { "@type": "MedicalProcedure", "name": "체질 맞춤 다이어트 한약" },
    { "@type": "MedicalProcedure", "name": "피부미용 및 안티에이징 리프팅" },
    { "@type": "MedicalProcedure", "name": "만성 피부질환 한방 케어" },
    { "@type": "MedicalProcedure", "name": "교통사고 후유증 치료 및 1인실 입원" },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}

