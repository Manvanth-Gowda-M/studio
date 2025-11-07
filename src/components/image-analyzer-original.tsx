'use client';

import { useState, useRef, type ChangeEvent } from 'react';
import Image from 'next/image';
import { analyzeProductImage, type AnalyzeProductImageOutput } from '@/ai/flows/analyze-product-image';
import { provideEcoRecommendations, type ProvideEcoRecommendationsOutput } from '@/ai/flows/provide-eco-recommendations';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import AnalysisResults from '@/components/analysis-results';
import EcoTips from '@/components/eco-tips';
import { Camera, Loader2, Upload } from 'lucide-react';

const uploadPlaceholder = PlaceHolderImages.find(p => p.id === 'upload-area');

export default function ImageAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeProductImageOutput | null>(null);
  const [ecoTips, setEcoTips] = useState<ProvideEcoRecommendationsOutput | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setAnalysisResult(null);
      setEcoTips(null);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const toBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });

  const handleAnalyze = async () => {
    if (!file) {
      toast({
        title: 'No image selected',
        description: 'Please upload or capture an image to analyze.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setAnalysisResult(null);
    setEcoTips(null);

    try {
      const photoDataUri = await toBase64(file);
      const analysis = await analyzeProductImage({ photoDataUri });
      setAnalysisResult(analysis);
      
      if (analysis.object) {
        const recommendations = await provideEcoRecommendations({ productCategory: analysis.object });
        setEcoTips(recommendations);
      }

    } catch (error) {
      console.error(error);
      toast({
        title: 'Analysis Failed',
        description: 'There was an error analyzing the image. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardContent className="p-6">
        <div className="grid gap-6">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg border-2 border-dashed border-muted-foreground/30 flex items-center justify-center">
            {previewUrl ? (
              <Image
                src={previewUrl}
                alt="Image preview"
                fill
                className="object-contain"
              />
            ) : (
              uploadPlaceholder && (
                <div className="text-center text-muted-foreground flex flex-col items-center gap-2">
                   <Upload className="w-10 h-10" />
                  <p>Upload an image to get started</p>
                </div>
              )
            )}
          </div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" onClick={handleUploadClick}>
              <Upload className="mr-2" />
              Upload Image
            </Button>
            <Button variant="outline" disabled>
              <Camera className="mr-2" />
              Use Camera
            </Button>
            <Button onClick={handleAnalyze} disabled={isLoading || !file}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                'Analyze'
              )}
            </Button>
          </div>
          
          {isLoading && (
            <div className="flex flex-col items-center justify-center gap-4 p-8">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="text-muted-foreground">AI is analyzing your item...</p>
            </div>
          )}

          {analysisResult && (
            <div className="grid gap-6 pt-4">
              <AnalysisResults result={analysisResult} />
              {ecoTips && <EcoTips tips={ecoTips} />}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
