import NotFoundView from '@/app/components/NotFoundView';

// notFound() внутри /[lang]/... (например, несуществующая страница услуги).
// <html>, шрифты и стили уже есть в [lang]/layout. Заголовок вкладки задаёт
// generateMetadata самой страницы.
export default function NotFound() {
  return <NotFoundView />;
}
