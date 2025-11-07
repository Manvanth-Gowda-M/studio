'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Globe } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

const indianLanguages = [
    { code: 'hi', name: 'Hindi' },
    { code: 'kn', name: 'Kannada' },
    { code: 'ta', name: 'Tamil' },
    { code: 'te', name: 'Telugu' },
    { code: 'ml', name: 'Malayalam' },
    { code: 'bn', name: 'Bengali' },
    { code: 'mr', name: 'Marathi' },
    { code: 'gu', name: 'Gujarati' },
    { code: 'pa', name: 'Punjabi' },
    { code: 'or', name: 'Oriya' },
    { code: 'as', name: 'Assamese' },
    { code: 'ur', name: 'Urdu' },
    { code: 'sd', name: 'Sindhi' },
    { code: 'ks', name: 'Kashmiri' },
    { code: 'mai', name: 'Maithili' },
    { code: 'sa', name: 'Sanskrit' },
    { code: 'ne', name: 'Nepali' },
];

export default function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false);

  const changeLanguage = (langCode: string) => {
    const googleTranslateElement = document.getElementById('google_translate_element');
    if (googleTranslateElement) {
        const langSelect = googleTranslateElement.querySelector('.goog-te-combo') as HTMLSelectElement | null;
        if(langSelect){
            langSelect.value = langCode;
            langSelect.dispatchEvent(new Event('change'));
        }
    }
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Select Language">
          <Globe className="h-5 w-5 text-foreground/60 transition-colors hover:text-foreground/80" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Select a Language</DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-72 w-full">
            <div className="p-4">
                <div className="flex flex-col space-y-2">
                <Button
                    variant="ghost"
                    onClick={() => changeLanguage('en')}
                    className="w-full justify-start"
                >
                    English (Default)
                </Button>
                {indianLanguages.map((lang) => (
                    <Button
                    key={lang.code}
                    variant="ghost"
                    onClick={() => changeLanguage(lang.code)}
                    className="w-full justify-start"
                    >
                    {lang.name}
                    </Button>
                ))}
                </div>
            </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
