"use client";
import "./globals.css";
import "./styles/fonts.css";

import Link from "next/link";
import Image from "next/image";
import { ChevronDown, User } from "lucide-react";
import LogoutButton from "@/Components/Util/LogoutButton";
import { useEffect } from "react";
import { useAuthStore } from "@/store/authStore";

export default function RootLayout({ children }) {
  const hydrate = useAuthStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, []);

  return (
    <html lang="fa" data-theme="Pixel" dir="rtl">
      <body className="">
          <div className="bg-base-100/90 text-base-content sticky top-0 z-30 flex h-16 w-full [transform:translate3d(0,0,0)] justify-center backdrop-blur transition-shadow duration-100 print:hidden">
            <nav className="navbar w-full py-0">
              <div className="flex flex-1 items-center md:gap-1 lg:gap-2">
                <Link href="/" className="ml-auto px-4">
                  <div className="h-10 overflow-hidden flex items-center">
                    <Image
                      src="/images/Samsung-logo-typing-3-1024x1024.jpg"
                      alt="Logo"
                      width={200}
                      height={40}
                      className="object-contain mix-blend-multiply -my-6"
                      priority
                    />
                  </div>
                </Link>
              </div>
              <LogoutButton />
              <div className="flex xl:gap-1">
                <div className="hidden flex-none items-center lg:inline-block">
                  <a
                    data-sveltekit-preload-data=""
                    href="/store/"
                    className="btn btn-sm text-sm bg-base-200 rounded-md btn-ghost drawer-button font-normal"
                  >
                    <User size={20} />
                    حسین سخاوتی
                    <ChevronDown size={10} />
                  </a>
                </div>
              </div>
            </nav>
          </div>
          {children}
      </body>
    </html>
  );
}
