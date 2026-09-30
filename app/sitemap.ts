import { MetadataRoute } from "next";
import { CLINIC_DATA } from "@/lib/clinicData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://homepage-five-chi.vercel.app";
  // 최근 대규모 업데이트 기준 일자 (ISO 문자열)
  const lastUpdated = new Date("2026-09-30T09:00:00.000Z");

  // 1. 고정 정적 페이지 목록
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: lastUpdated,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about/column`,
      lastModified: new Date(), // 블로그 칼럼은 상시 업데이트되므로 최신 반영
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: lastUpdated,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/for-ai`,
      lastModified: lastUpdated,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  // 2. 모든 클리닉 및 진료과목 상세 페이지 (CLINIC_DATA 기반으로 100% 자동 동기화)
  const clinicPages: MetadataRoute.Sitemap = Object.entries(CLINIC_DATA).map(
    ([slug, item]) => {
      // 핵심 주요 진료과목(여드름, 흉터, 다이어트한약, 입원실)은 우선순위 0.9 부여
      const isCoreTreatment = [
        "skin/acne",
        "skin/scar",
        "diet/medicine",
        "traffic/room",
      ].includes(slug);

      const priority = item.priority ?? (isCoreTreatment ? 0.9 : 0.8);

      return {
        url: `${baseUrl}/clinic/${slug}`,
        lastModified: lastUpdated,
        changeFrequency: "weekly" as const,
        priority: priority,
      };
    }
  );

  return [...staticPages, ...clinicPages];
}
