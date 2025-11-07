'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Loader2, Volume2 } from 'lucide-react';

const languages = [
  { value: 'hi', label: 'Hindi' },
  { value: 'kn', label: 'Kannada' },
  { value: 'ta', label: 'Tamil' },
  { value: 'te', label: 'Telugu' },
  { value: 'ml', label: 'Malayalam' },
  { value: 'bn', label: 'Bengali' },
  { value: 'mr', label: 'Marathi' },
  { value: 'gu', label: 'Gujarati' },
  { value: 'pa', label: 'Punjabi' },
  { value: 'or', label: 'Odia' },
  { value: 'as', label: 'Assamese' },
  { value: 'ne', label: 'Nepali' },
  { value: 'ur', label: 'Urdu' },
];

export default function Translator() {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [targetLang, setTargetLang] = useState('hi');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const translateText = () => {
    if (!inputText.trim()) {
      setError('⚠️ Please enter some text to translate.');
      setTranslatedText('');
      return;
    }

    setIsLoading(true);
    setError('');
    setTranslatedText('');

    fetch('https://libretranslate.com/translate', {
      method: 'POST',
      body: JSON.stringify({
        q: inputText,
        source: 'en',
        target: targetLang,
      }),
      headers: { 'Content-Type': 'application/json' },
    })
      .then(res => {
        if (!res.ok) {
          throw new Error('Translation service failed.');
        }
        return res.json();
      })
      .then(data => {
        if (data.translatedText) {
          setTranslatedText(data.translatedText);
        } else {
          setError('❌ Translation failed. The response was unexpected.');
        }
      })
      .catch(() => {
        setError('❌ Translation failed. Please check your connection or try again later.');
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const speakTranslation = () => {
    if (!translatedText || error) return;
    const utterance = new SpeechSynthesisUtterance(translatedText);
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="container mx-auto flex flex-1 flex-col items-center justify-center gap-5 p-5">
      <Textarea
        id="inputText"
        placeholder="Type or paste English text here..."
        value={inputText}
        onChange={e => setInputText(e.target.value)}
        className="h-40 w-full max-w-3xl rounded-lg border-2 border-primary text-base focus-visible:ring-primary"
      />
      
      <div className="flex flex-wrap items-center justify-center gap-4">
        <label htmlFor="targetLang" className="text-foreground font-medium">Translate to:</label>
        <Select value={targetLang} onValueChange={setTargetLang}>
            <SelectTrigger className="w-[180px] border-2 border-primary focus:ring-primary">
                <SelectValue placeholder="Select Language" />
            </SelectTrigger>
            <SelectContent>
                {languages.map(lang => (
                    <SelectItem key={lang.value} value={lang.value}>{lang.label}</SelectItem>
                ))}
            </SelectContent>
        </Select>
        <Button onClick={translateText} disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isLoading ? 'Translating...' : 'Translate'}
        </Button>
      </div>

      <div id="output" className="min-h-[150px] w-full max-w-3xl rounded-lg border-2 border-green-500 bg-green-50 p-4 text-lg text-green-900">
        {isLoading && <p className="text-gray-500">⏳ Translating...</p>}
        {error && <p className="text-red-600">{error}</p>}
        {translatedText && <p>{translatedText}</p>}
        {!isLoading && !error && !translatedText && <p className="text-gray-500">Translation will appear here...</p>}
      </div>

      <Button onClick={speakTranslation} variant="outline" disabled={!translatedText || !!error}>
        <Volume2 className="mr-2" /> Listen Translation
      </Button>
    </div>
  );
}
