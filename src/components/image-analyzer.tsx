'use client';

import { useState, useRef, type ChangeEvent, useEffect } from 'react';
import Image from 'next/image';
import { analyzeProductImage, type AnalyzeProductImageOutput } from '@/ai/flows/analyze-product-image';
import { provideEcoRecommendations, type ProvideEcoRecommendationsOutput } from '@/ai/flows/provide-eco-recommendations';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import AnalysisResults from '@/components/analysis-results';
import EcoTips from '@/components/eco-tips';
import { Camera, Loader2, Upload, RefreshCw, Aperture } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const uploadPlaceholder = PlaceHolderImages.find(p => p.id === 'upload-area');

export default function ImageAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeProductImageOutput | null>(null);
  const [ecoTips, setEcoTips] = useState<ProvideEcoRecommendationsOutput | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | undefined>(undefined);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isCameraOpen) {
      const getCameraPermission = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
          setHasCameraPermission(true);
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Camera Access Denied',
            description: "To use the camera, you'll need to grant permission in your browser settings.",
          });
          setIsCameraOpen(false);
        }
      };
      getCameraPermission();
    } else {
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
      }
    }
  }, [isCameraOpen, toast]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setAnalysisResult(null);
      setEcoTips(null);
      setIsCameraOpen(false);
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleCameraToggle = () => {
    setIsCameraOpen(prev => !prev);
    setFile(null);
    setPreviewUrl(null);
    setAnalysisResult(null);
    setEcoTips(null);
  }

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
      canvas.toBlob((blob) => {
        if (blob) {
          const capturedFile = new File([blob], "capture.jpg", { type: "image/jpeg" });
          setFile(capturedFile);
          setPreviewUrl(URL.createObjectURL(capturedFile));
          setIsCameraOpen(false);
        }
      }, 'image/jpeg');
    }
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

  const reset = () => {
    setFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setAnalysisResult(null);
    setEcoTips(null);
    setIsCameraOpen(false);
  }

  return (
    <>
      <Card className="w-full">
        <CardContent className="p-6">
          <div className="grid gap-6">
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border-2 border-dashed border-muted-foreground/30 flex items-center justify-center bg-secondary/30">
              {isCameraOpen ? (
                 <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
              ) : previewUrl ? (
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
              <canvas ref={canvasRef} className="hidden" />
            </div>
            {hasCameraPermission === false && !isCameraOpen && (
              <Alert variant="destructive">
                <AlertTitle>Camera Access Denied</AlertTitle>
                <AlertDescription>
                  To use the camera, you'll need to grant permission in your browser settings.
                </AlertDescription>
              </Alert>
            )}

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {isCameraOpen ? (
                <>
                  <Button variant="outline" onClick={handleCameraToggle}>
                    <Upload className="mr-2" />
                    Switch to Upload
                  </Button>
                  <Button onClick={handleCapture}>
                    <Aperture className="mr-2" />
                    Capture
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outline" onClick={handleUploadClick}>
                    <Upload className="mr-2" />
                    Upload Image
                  </Button>
                  <Button variant="outline" onClick={handleCameraToggle}>
                    <Camera className="mr-2" />
                     {isCameraOpen ? 'Close Camera' : 'Use Camera'}
                  </Button>
                </>
              )}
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
            
            {(analysisResult || file) && !isLoading && (
                <Button variant="ghost" onClick={reset} className="w-full md:w-auto md:justify-self-center">
                  <RefreshCw className="mr-2" />
                  Start Over
                </Button>
            )}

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
    </>
  );
}
