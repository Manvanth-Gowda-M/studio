import type { AnalyzeProductImageOutput } from '@/ai/flows/analyze-product-image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useI18n } from '@/locales/client';
import { CircleCheck, CircleX, Info, Recycle, Star } from 'lucide-react';

type Props = {
  result: AnalyzeProductImageOutput;
};

export default function AnalysisResults({ result }: Props) {
  const t = useI18n();
  const lifeRemainingValue = parseInt(result.life_remaining, 10);

  const StatCard = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string | number }) => (
    <div className="flex flex-col items-center justify-center gap-2 rounded-lg bg-secondary/50 p-4 text-center">
      <div className="text-primary">{icon}</div>
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <p className="text-2xl font-bold font-headline">{value}</p>
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-2">
          {t('analysis_results.analysis_for')}: <span className="text-primary">{result.object}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard icon={<Star className="h-8 w-8" />} label={t('analysis_results.eco_score')} value={result.eco_score} />
          <StatCard icon={<Recycle className="h-8 w-8" />} label={t('analysis_results.co2_saved')} value={result.co2_saved} />
          <div className="flex flex-col items-center justify-center gap-2 rounded-lg bg-secondary/50 p-4 text-center">
            <div className="text-primary"><Info className="h-8 w-8" /></div>
            <p className="text-sm font-medium text-muted-foreground">{t('analysis_results.condition')}</p>
            <Badge variant="secondary" className="text-lg">{result.condition}</Badge>
          </div>
          <div className="flex flex-col items-center justify-center gap-2 rounded-lg bg-secondary/50 p-4 text-center">
            {result.recyclable ? (
              <div className="text-green-600"><CircleCheck className="h-8 w-8" /></div>
            ) : (
              <div className="text-red-600"><CircleX className="h-8 w-8" /></div>
            )}
            <p className="text-sm font-medium text-muted-foreground">{t('analysis_results.recyclable')}</p>
            <Badge variant={result.recyclable ? "default" : "destructive"} className="bg-primary/80 text-lg">
              {result.recyclable ? t('analysis_results.yes') : t('analysis_results.no')}
            </Badge>
          </div>
        </div>
        <div>
          <label htmlFor="life-remaining" className="text-sm font-medium text-muted-foreground">
            {t('analysis_results.estimated_life_remaining')}
          </label>
          <div className="flex items-center gap-4 mt-2">
            <Progress id="life-remaining" value={lifeRemainingValue} className="h-4" />
            <span className="font-bold text-lg text-primary">{result.life_remaining}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
