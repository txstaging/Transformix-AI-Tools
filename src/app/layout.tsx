import type { Metadata } from "next";
import { Poppins, Tajawal } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Transformix AI Tools | أدوات ذكية لنمو شركتك",
  description:
    "منظومة وكلاء ذكاء اصطناعي للتحليل والأتمتة والتسويق وخدمة العملاء واتخاذ قرارات أسرع.",
  icons: {
    icon: "/assets/nav-logo.png",
    shortcut: "/assets/nav-logo.png",
    apple: "/assets/nav-logo.png",
  },
};

const preferenceScript = `
(function(){
  try {
    var theme = localStorage.getItem('transformix-theme') || 'light';
    var locale = localStorage.getItem('transformix-locale') || 'ar';
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  } catch (_) {}
})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning className={`${tajawal.variable} ${poppins.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferenceScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
