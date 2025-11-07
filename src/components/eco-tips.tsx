import type { ProvideEcoRecommendationsOutput } from '@/ai/flows/provide-eco-recommendations';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, MapPin, Recycle } from 'lucide-react';

type Props = {
  tips: ProvideEcoRecommendationsOutput;
};

export default function EcoTips({ tips }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Eco Recommendations</CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full" defaultValue='reuse-tips'>
          {tips.reuseTips && tips.reuseTips.length > 0 && (
            <AccordionItem value="reuse-tips">
              <AccordionTrigger className="text-lg">
                <div className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  Creative Reuse Tips
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc space-y-2 pl-6 text-base text-muted-foreground">
                  {tips.reuseTips.map((tip, index) => (
                    <li key={index}>{tip}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          )}
          {tips.recyclingSectors && (
             <AccordionItem value="recycling-sectors">
             <AccordionTrigger className="text-lg">
               <div className="flex items-center gap-2">
                 <Recycle className="h-5 w-5 text-primary" />
                 Recycling Sectors
               </div>
             </AccordionTrigger>
             <AccordionContent className="space-y-4">
                <div>
                  <h4 className='font-semibold'>Household</h4>
                  <p className="text-base text-muted-foreground">{tips.recyclingSectors.household}</p>
                </div>
                <div>
                  <h4 className='font-semibold'>Industrial</h4>
                  <p className="text-base text-muted-foreground">{tips.recyclingSectors.industrial}</p>
                </div>
                <div>
                  <h4 className='font-semibold'>Other</h4>
                  <p className="text-base text-muted-foreground">{tips.recyclingSectors.other}</p>
                </div>
             </AccordionContent>
           </AccordionItem>
          )}
          {tips.recyclingCenterInfo && (
            <AccordionItem value="recycling-info">
              <AccordionTrigger className="text-lg">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Recycling Center Info
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-base text-muted-foreground">{tips.recyclingCenterInfo}</p>
              </AccordionContent>
            </AccordionItem>
          )}
        </Accordion>
      </CardContent>
    </Card>
  );
}
