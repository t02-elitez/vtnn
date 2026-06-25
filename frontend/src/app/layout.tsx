import type { ReactNode } from 'react';
import { Providers } from './providers';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

// Font chính cho body - Inter (hiện đại, dễ đọc, hỗ trợ tiếng Việt tốt)
const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
});

// Font cho tiêu đề - Plus Jakarta Sans (tạo cảm giác mới, sạch)
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

export const metadata = {
  title: 'Vật tư nông nghiệp - Nông Sản 24h',
  description: 'Hệ thống quản lý và bán vật tư nông nghiệp chuyên nghiệp',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} ${plusJakartaSans.variable}`}
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
