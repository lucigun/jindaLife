import "./globals.css";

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
      <body>{children}</body>
    </html>
  );
}
