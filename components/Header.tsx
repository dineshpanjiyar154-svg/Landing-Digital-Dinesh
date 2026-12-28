import Image from "next/image";
import logo from "@/public/logo.png";
import { brand } from "@/lib/site";
import { BlackBar } from "./BlackBar";

export function Header() {
  return (
    <>
      <BlackBar />
      <header className="flex justify-center px-5 py-4 sm:py-6 short:pt-3 short:pb-1">
        <Image
          src={logo}
          alt={brand}
          priority
          sizes="(min-width: 640px) 230px, 180px"
          className="logo-float h-auto w-[180px] sm:w-[230px] short:w-[150px]"
        />
      </header>
    </>
  );
}
