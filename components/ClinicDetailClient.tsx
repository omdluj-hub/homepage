"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { ClinicItem, MENU_STRUCTURE } from "@/lib/clinicData";

// 숫자를 감지하여 크기를 키우고 가독성을 높이는 헬퍼 함수
const formatText = (text: string) => {
  if (!text) return text;
  return text.split(/(\d+)/).map((part, i) => 
    /\d+/.test(part) ? (
      <span key={i} className="font-sans inline-block translate-y-[-0.02em]" style={{ fontVariantNumeric: 'lining-nums' }}>
        {part}
      </span>
    ) : part
  );
};

interface Props {
  fullPath: string;
  category: string;
  data: ClinicItem;
}

export default function ClinicDetailClient({ fullPath, category, data }: Props) {
  const currentCategory = MENU_STRUCTURE.find(m => m.path === (category === 'beauty' ? 'skin' : category));
  const subMenus = currentCategory?.subMenus || [];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [mainImageSlide, setMainImageSlide] = useState(0);

  useEffect(() => {
    const imagesToSlide = data?.gallery || data?.images;
    if (imagesToSlide && imagesToSlide.length > 1) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % imagesToSlide.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [data?.gallery, data?.images]);

  useEffect(() => {
    if (data?.images && data.images.length > 1) {
      const timer = setInterval(() => {
        setMainImageSlide((prev) => (prev + 1) % data.images.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [data?.images]);

  return (
    <div className="flex flex-col bg-white pt-[110px] md:pt-[120px]">
      {/* Sub Navigation Bar */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-gray-100 sticky top-[80px] md:top-[90px] z-40 overflow-x-auto no-scrollbar">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex items-center justify-center min-w-max gap-8 md:gap-12">
            {subMenus.map((menu: any) => {
              if (menu.isExternal) {
                return (
                  <a
                    key={menu.name}
                    href={menu.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 my-auto text-[11px] font-bold tracking-wider text-white bg-[#03C75A] hover:bg-[#02b351] rounded-sm transition-all shadow-sm"
                  >
                    <span className="w-3.5 h-3.5 rounded-full bg-white text-[#03C75A] flex items-center justify-center text-[9px] font-black">N</span>
                    <span>{menu.name}</span>
                  </a>
                );
              }
              const isActive = `/clinic/${fullPath}` === menu.href;
              return (
                <Link
                  key={menu.name}
                  href={menu.href}
                  className={`px-0 py-5 text-[11px] md:text-[12px] font-bold tracking-[0.2em] uppercase transition-all border-b-2 ${
                    isActive 
                    ? "border-primary text-primary" 
                    : "border-transparent text-gray-400 hover:text-black"
                  }`}
                >
                  <span className="font-sans">{menu.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Clinic Header */}
      <section className="bg-secondary py-24 md:py-32 border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6 text-center animate-fade-in-up">
          <span className="inline-block text-[10px] font-bold tracking-[0.4em] uppercase text-primary mb-8">
            Treatment Program
          </span>
          <h1 className="text-4xl md:text-6xl text-black mb-8 tracking-tight uppercase font-sans font-bold">
            {formatText(data.title)}
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed text-gray-500 break-keep">
            {formatText(data.subtitle)}
          </p>
        </div>
      </section>

      {fullPath === 'traffic/room' ? (
        /* --- PREMIUM WARD: Original Ratio Side-by-side Slider --- */
        <section className="py-24 md:py-32 bg-white">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
              <div className="w-full lg:w-1/2 order-2 lg:order-1 sticky top-40">
                <div className="grid luxury-shadow luxury-border bg-white rounded-sm overflow-hidden">
                  {data.gallery && data.gallery.map((img: string, idx: number) => (
                    <div 
                      key={idx} 
                      className={`col-start-1 row-start-1 transition-all duration-[1000ms] ease-in-out ${idx === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img} alt={`${data.title} ${idx + 1}`} className="w-full h-auto block" />
                    </div>
                  ))}
                  <div className="col-start-1 row-start-1 self-end justify-self-center mb-6 flex gap-2 z-20">
                    {data.gallery && data.gallery.map((_: any, idx: number) => (
                      <div key={idx} className={`h-1 transition-all ${idx === currentSlide ? 'w-6 bg-primary' : 'w-2 bg-gray-300'}`} />
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="w-full lg:w-1/2 order-1 lg:order-2">
                <div className="mb-16">
                  <h2 className="text-xs font-bold tracking-[0.4em] uppercase text-primary mb-8 font-serif italic">Overview</h2>
                  <p className="text-base md:text-lg text-black font-light leading-relaxed mb-12 break-keep">{formatText(data.description)}</p>
                </div>
                <div className="space-y-12 break-keep">
                  <h2 className="text-xs font-bold tracking-[0.4em] uppercase text-primary font-serif italic">Key Features</h2>
                  {data.features.map((feature: any, idx: number) => (
                    <div key={idx} className="flex gap-8 group">
                      <span className="text-3xl font-serif italic text-primary/20 group-hover:text-primary transition-all">0{idx + 1}</span>
                      <div className="pt-1">
                        <h3 className="text-lg font-bold text-black mb-3 tracking-tight font-sans">{formatText(feature.title)}</h3>
                        <p className="text-base text-gray-500 font-light leading-relaxed">{formatText(feature.desc)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 입원예약-네이버톡톡 CTA 버튼 */}
                <div className="mt-14 pt-10 border-t border-gray-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-5">
                  <a
                    href="https://talk.naver.com/profile/w0k9p0w"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 bg-[#03C75A] text-white px-8 py-5 rounded-sm text-xs font-bold tracking-[0.15em] uppercase hover:bg-[#02b351] transition-all shadow-lg hover:shadow-xl group"
                  >
                    <span className="w-5 h-5 rounded-full bg-white text-[#03C75A] flex items-center justify-center text-xs font-black">
                      N
                    </span>
                    <span>입원예약-네이버톡톡</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
                  </a>
                  <p className="text-xs text-gray-400 font-light leading-relaxed">
                    실시간 잔여 병실 및 365일 입원 절차를 빠르게 1:1 상담받으실 수 있습니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* --- ALL OTHER PAGES --- */
        <>
          <section className="py-24 md:py-32 bg-white">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12">
              <div className="flex flex-col lg:flex-row gap-24 items-start">
                <div className="lg:w-1/2 sticky top-40">
                  <div className="luxury-shadow luxury-border bg-white rounded-sm overflow-hidden w-full">
                    {data.images ? (
                      <div className="relative w-full">
                        {data.images.map((img: string, idx: number) => (
                          <div
                            key={idx}
                            className={`${idx === 0 ? 'relative' : 'absolute inset-0'} transition-opacity duration-1000 ${idx === mainImageSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={img} alt={`${data.title} ${idx + 1}`} className="w-full h-auto block" />
                          </div>
                        ))}
                        {/* 슬라이드 인디케이터 */}
                        {data.images.length > 1 && (
                          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                            {data.images.map((_: any, idx: number) => (
                              <button
                                key={idx}
                                onClick={() => setMainImageSlide(idx)}
                                className={`h-[2px] transition-all duration-500 ${idx === mainImageSlide ? 'bg-primary w-8' : 'bg-white/60 w-4 hover:bg-white'}`}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="relative w-full">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={data.image || "/images/상담.jpg"} alt={data.title} className="w-full h-auto block" />
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="lg:w-1/2">
                  <div className="mb-20">
                    <h2 className="text-xs font-bold tracking-[0.4em] uppercase text-primary mb-8">Overview</h2>
                    <p className="text-base md:text-lg text-black font-light leading-relaxed mb-12 break-keep font-sans">{formatText(data.description)}</p>
                  </div>
                  <div className="space-y-16 break-keep">
                    <h2 className="text-xs font-bold tracking-[0.4em] uppercase text-primary">Key Features</h2>
                    {data.features.map((feature: any, idx: number) => (
                      <div key={idx} className="flex gap-12 group">
                        <span className="text-3xl font-sans font-bold text-primary/20 group-hover:text-primary transition-all">0{idx + 1}</span>
                        <div className="pt-2">
                          <h3 className="text-xl font-bold text-black mb-4 tracking-tight font-sans">{formatText(feature.title)}</h3>
                          <p className="text-base text-gray-500 font-light leading-relaxed">{formatText(feature.desc)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {data.cta && (
                    <div className="mt-24 pt-12 border-t border-gray-100">
                      <Link
                        href={data.cta.href}
                        target={data.cta.href.startsWith('http') ? "_blank" : "_self"}
                        className="inline-flex items-center gap-6 bg-accent text-white px-10 py-5 tracking-[0.2em] uppercase text-[11px] font-bold hover:bg-primary transition-all rounded-sm shadow-xl"
                      >
                        {data.cta.title}
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {data.gallery && (
            <section className="py-32 bg-secondary border-t border-gray-100">
              <div className="max-w-[1440px] mx-auto px-6">
                <div className="text-center mb-24">
                  <h2 className="text-[10px] font-bold tracking-[0.4em] uppercase text-primary mb-6">Gallery</h2>
                  <h3 className="text-5xl text-black tracking-tight uppercase font-sans font-bold">Space Experience</h3>
                </div>
                <div className="relative group max-w-5xl mx-auto">
                  <div className="relative overflow-hidden bg-white luxury-shadow luxury-border rounded-sm">
                    <div className="grid">
                      {data.gallery.map((img: string, idx: number) => (
                        <div 
                          key={idx} 
                          className={`col-start-1 row-start-1 transition-all duration-1000 ${idx === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={img} alt={`갤러리 이미지 ${idx + 1}`} className="w-full h-auto block" />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-center mt-12 gap-4">
                    {data.gallery.map((_: any, idx: number) => (
                      <button 
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`h-[2px] transition-all duration-500 ${idx === currentSlide ? 'bg-primary w-12' : 'bg-gray-200 w-6 hover:bg-primary/50'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
