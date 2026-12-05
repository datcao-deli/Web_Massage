import React from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Header lang="vi" />
      <main className="pd-locale-main flex min-h-[70vh] items-center justify-center px-6 py-28">
        <div className="max-w-lg rounded-3xl border border-[#d6cec8] bg-[#faf8f5] p-10 text-center shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#976b68]">
            DANAMA · 404
          </p>
          <h1 className="mt-2 font-serif text-5xl font-semibold text-[#1b3d2e]">
            Không tìm thấy trang
          </h1>
          <p className="mt-3 text-sm text-[#6b625a]">
            Trang bạn yêu cầu không tồn tại hoặc đã được di chuyển. Vui lòng quay
            về trang chủ hoặc xem danh sách liệu trình tại spa.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/vi"
              className="inline-flex min-h-11 items-center rounded-full bg-[linear-gradient(135deg,#aa837f,#84615e)] px-6 text-sm font-bold text-[#f4f1ed] hover:brightness-105"
            >
              Về trang chủ (VI)
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-full border border-[#1b3d2e] px-6 text-sm font-semibold text-[#1b3d2e] hover:bg-[#1b3d2e] hover:text-[#f4f1ed]"
            >
              English Home
            </Link>
          </div>
        </div>
      </main>
      <Footer lang="vi" />
    </>
  );
}
