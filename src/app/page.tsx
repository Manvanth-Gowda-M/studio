import ImageAnalyzer from '@/components/image-analyzer';
import { getI18n } from '@/locales/server';

export default async function Home() {
  const t = await getI18n();

  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none font-headline">
            {t('home.title')}
          </h1>
          <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl">
            {t('home.subtitle')}
          </p>
        </div>
        <div className="mx-auto max-w-4xl pt-12">
          <ImageAnalyzer />
        </div>
      </div>
    </section>
  );
}
