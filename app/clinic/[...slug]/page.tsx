import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ClinicDetailClient from "@/components/ClinicDetailClient";
import { CLINIC_DATA } from "@/lib/clinicData";

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

// 1. 모든 클리닉 세그먼트를 빌드 타임에 정적 생성(SSG)
export async function generateStaticParams() {
  return Object.keys(CLINIC_DATA).map((key) => ({
    slug: key.split("/"),
  }));
}

// 2. 검색엔진(SEO) 및 구글 서치 콘솔용 동적 메타데이터 생성
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const fullPath = slug.join("/");
  const data = CLINIC_DATA[fullPath];

  if (!data) {
    return {
      title: "진료 안내 | 후한의원 구미점",
      description: "후한의원 구미점 진료 안내 페이지입니다.",
    };
  }

  const pageTitle = `${data.title} | 후한의원 구미점`;
  const pageDescription = `${data.title} - ${data.subtitle}. ${data.description.slice(0, 120)}...`;
  const canonicalUrl = `/clinic/${fullPath}`;
  const ogImage =
    data.image ||
    (data.images && data.images[0]) ||
    (data.gallery && data.gallery[0]) ||
    "/images/상담.jpg";

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: data.keywords || ["후한의원구미점", "구미한의원", data.title],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: `https://homepage-five-chi.vercel.app${canonicalUrl}`,
      siteName: "후한의원 구미점",
      locale: "ko_KR",
      type: "website",
      images: [
        {
          url: ogImage,
          alt: data.title,
        },
      ],
    },
  };
}

export default async function ClinicDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const fullPath = slug.join("/");
  const category = slug[0];
  const data = CLINIC_DATA[fullPath];

  if (!data) {
    notFound();
  }

  // Schema.org MedicalProcedure / MedicalWebPage 구조화 데이터
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": `${data.title} - 후한의원 구미점`,
    "description": data.description,
    "url": `https://homepage-five-chi.vercel.app/clinic/${fullPath}`,
    "mainEntity": {
      "@type": "MedicalProcedure",
      "name": data.title,
      "description": data.subtitle,
      "procedureType": "NoninvasiveProcedure",
      "provider": {
        "@type": "MedicalClinic",
        "name": "후한의원 구미점",
        "telephone": "054-474-1075",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "인동가산로 9-3 노블레스타워 4층",
          "addressLocality": "구미시",
          "addressRegion": "경상북도",
          "postalCode": "39225",
          "addressCountry": "KR",
        },
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ClinicDetailClient fullPath={fullPath} category={category} data={data} />
    </>
  );
}
