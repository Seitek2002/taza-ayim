import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calculator, MessageCircle, Phone, Sparkles } from 'lucide-react';

/*
 * Страница 404. Одна на весь сайт: и для неизвестных адресов
 * (src/app/global-not-found.tsx), и для несуществующих страниц услуг
 * (src/app/[lang]/not-found.tsx). Язык в момент 404 неизвестен, поэтому
 * тексты на двух языках: русский крупно, кыргызский под ним.
 */

const WHATSAPP_URL = 'https://wa.me/996709058182';
const PHONE = '+996559554225';

export default function NotFoundView() {
  return (
    <main className='min-h-screen bg-light flex flex-col'>
      <header className='bg-white shadow-sm'>
        <div className='container mx-auto px-4 py-3 flex items-center justify-between gap-4'>
          <Link prefetch={false} href='/ru' className='flex items-center gap-3 group'>
            <Image src='/logo.png' width={44} height={44} alt='' />
            <span className='flex flex-col'>
              <span className='text-xl font-bold text-primary leading-none group-hover:text-secondary transition-colors'>
                Таза Айым
              </span>
              <span className='text-xs text-secondary-dark font-bold uppercase'>
                Клининговая компания
              </span>
            </span>
          </Link>
          <a
            href={WHATSAPP_URL}
            target='_blank'
            rel='noopener'
            className='bg-primary hover:bg-green-700 text-white font-bold py-2.5 px-5 rounded-full transition inline-flex items-center gap-2 text-sm'
          >
            <MessageCircle size={18} aria-hidden='true' />
            <span className='hidden sm:inline'>Написать в</span> WhatsApp
          </a>
        </div>
      </header>

      <section className='flex-1 flex items-center'>
        <div className='container mx-auto px-4 py-16 md:py-24 text-center max-w-2xl'>
          {/* «404», где ноль — мыльный пузырь */}
          <div
            aria-hidden='true'
            className='flex items-center justify-center gap-2 md:gap-4 mb-10 select-none text-[112px] md:text-[160px] font-extrabold text-primary leading-none'
          >
            <span>4</span>
            <span className='relative inline-grid place-items-center w-[0.78em] h-[0.78em] rounded-full border-[6px] md:border-8 border-secondary/50 bg-[radial-gradient(circle_at_32%_28%,#ffffff_0%,#ffffff_18%,rgba(0,155,158,0.12)_55%,rgba(0,155,158,0.28)_100%)] shadow-[inset_0_-10px_24px_rgba(0,155,158,0.18)]'>
              <Sparkles className='w-[0.3em] h-[0.3em] text-secondary' strokeWidth={1.6} />
              {/* маленькие пузырьки вокруг */}
              <span className='absolute -top-[0.12em] -right-[0.16em] w-[0.18em] h-[0.18em] rounded-full border-[3px] border-secondary/40 bg-white/70' />
              <span className='absolute top-[0.12em] -right-[0.34em] w-[0.1em] h-[0.1em] rounded-full border-2 border-secondary/40 bg-white/70' />
              <span className='absolute -bottom-[0.06em] -left-[0.2em] w-[0.13em] h-[0.13em] rounded-full border-2 border-secondary/40 bg-white/70' />
            </span>
            <span>4</span>
          </div>

          <h1 className='text-3xl md:text-4xl font-bold text-gray-900 leading-tight text-balance'>
            Здесь уже чисто: такой страницы нет
          </h1>
          <p lang='ky' className='mt-2 text-lg font-semibold text-secondary-dark'>
            Бул жерде таза: мындай баракча жок
          </p>

          <p className='mt-6 text-lg text-gray-600 leading-relaxed'>
            Возможно, в адресе опечатка или ссылка устарела. Начните с главной
            или посчитайте стоимость уборки.
          </p>
          <p lang='ky' className='mt-1 text-gray-500'>
            Дарекке ката кетиши же шилтеме эскириши мүмкүн.
          </p>

          <div className='mt-10 flex flex-col sm:flex-row gap-3 justify-center'>
            <Link
              prefetch={false}
              href='/ru'
              className='bg-primary hover:bg-green-700 text-white font-bold py-4 px-8 rounded-full transition shadow-xl shadow-primary/30 inline-flex items-center justify-center gap-2'
            >
              На главную
              <ArrowRight size={20} aria-hidden='true' />
            </Link>
            <Link
              prefetch={false}
              href='/ru/prices'
              className='bg-white hover:bg-gray-50 text-primary border-2 border-primary font-bold py-4 px-8 rounded-full transition inline-flex items-center justify-center gap-2'
            >
              <Calculator size={20} aria-hidden='true' />
              Цены и калькулятор
            </Link>
          </div>
          <p className='mt-5'>
            <Link
              prefetch={false}
              href='/ky'
              lang='ky'
              className='text-secondary-dark font-semibold underline underline-offset-4 hover:text-primary'
            >
              Башкы бетке (кыргызча)
            </Link>
          </p>

          <p className='mt-12 text-sm text-gray-500 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1'>
            <Phone size={16} aria-hidden='true' />
            <span>Не нашли нужное? Позвоните:</span>
            <a href={`tel:${PHONE}`} className='font-bold text-primary hover:underline'>
              +996 559 554 225
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
