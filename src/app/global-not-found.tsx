import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
import NotFoundView from '@/app/components/NotFoundView';
import './[lang]/globals.css';

/*
 * 404 для адресов, которых нет ни в одном маршруте (например /ru/abc).
 * Корневой layout у нас внутри [lang], поэтому без этого файла Next
 * показывал свою системную страницу «404: This page could not be found».
 * Включается флагом experimental.globalNotFound в next.config.ts.
 */

const montserrat = Montserrat({
  subsets: ['cyrillic', 'latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Страница не найдена — Таза Айым',
  description: 'Такой страницы на сайте нет. Клининговая компания «Таза Айым», Бишкек.',
};

export default function GlobalNotFound() {
  return (
    <html lang='ru'>
      <body className={`${montserrat.variable} font-sans text-gray-800 antialiased`}>
        <NotFoundView />
      </body>
    </html>
  );
}
