import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Русский музей фотографии",
  description: "История фотографии, выставки и события в Нижнем Новгороде."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body><Header />{children}<Footer /></body></html>;
}