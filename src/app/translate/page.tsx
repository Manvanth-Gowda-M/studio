import Translator from "@/components/translator";

export default function TranslatePage() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      <header className="bg-primary text-primary-foreground p-4 text-center">
        <h1 className="text-2xl font-bold font-headline">🌐 Indian Local Language Translator</h1>
      </header>
      <main className="flex-1 flex">
        <Translator />
      </main>
      <footer className="text-center p-4 bg-muted text-muted-foreground text-sm">
        Powered by LibreTranslate • Free Indian Language Translator
      </footer>
    </div>
  );
}
