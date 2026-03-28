import "./globals.css";
import Script from "next/script";

export const metadata = {
  title: "키키융글의 2026",
  description: "나를 키우는 건강한 2026년",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        {children}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-ZCSYR21SS7"
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-ZCSYR21SS7');
            `,
          }}
        />
      </body>
    </html>
  );
}
