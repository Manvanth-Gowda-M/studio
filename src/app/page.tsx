import ImageAnalyzer from '@/components/image-analyzer';

export default function Home() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none font-headline">
            Analyze Your Item's Eco-Impact
          </h1>
          <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl">
            Snap a picture or upload an image to get instant insights on your
            product's lifecycle, recyclability, and carbon footprint.
          </p>
        </div>
        <div className="mx-auto max-w-4xl pt-12">
          <ImageAnalyzer />
        </div>
      </div>
    </section>
  );
}
