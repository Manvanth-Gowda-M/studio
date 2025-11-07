'use client';

import { BarChart, DonutChart } from '@tremor/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Recycle, BarChart3, PieChart as PieIcon, ArrowUp } from 'lucide-react';

const scansData = [
  { date: 'Mon', Scans: 12 },
  { date: 'Tue', Scans: 18 },
  { date: 'Wed', Scans: 7 },
  { date: 'Thu', Scans: 15 },
  { date: 'Fri', Scans: 21 },
  { date: 'Sat', Scans: 25 },
  { date: 'Sun', Scans: 19 },
];

export default function DashboardClient() {
  const itemsData = [
    { name: 'Recyclable', value: 78, color: 'hsl(var(--chart-1))' },
    { name: 'Non-Recyclable', value: 22, color: 'hsl(var(--chart-2))' },
  ];
  
  const valueFormatter = (number: number) =>
    `${new Intl.NumberFormat('us').format(number).toString()}`;
  
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {/* Stat Cards */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total CO₂ Saved</CardTitle>
          <Recycle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">12.8 kg</div>
          <p className="text-xs text-muted-foreground">+2.1 kg from last month</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Scans</CardTitle>
          <BarChart3 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">117</div>
          <p className="text-xs text-muted-foreground">+32 from last month</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Recyclable Rate</CardTitle>
          <PieIcon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">78%</div>
          <p className="text-xs text-muted-foreground">
            <span className="flex items-center text-green-600">
              <ArrowUp className="h-3 w-3 mr-1" />
              +5% from last month
            </span>
          </p>
        </CardContent>
      </Card>

      {/* Charts */}
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Scans per Day</CardTitle>
        </CardHeader>
        <CardContent>
          <BarChart
            className="mt-6 h-72"
            data={scansData}
            index="date"
            categories={['Scans']}
            colors={['green']}
            valueFormatter={valueFormatter}
            yAxisWidth={48}
            showLegend={false}
          />
        </CardContent>
      </Card>
      <Card className="md:col-span-1">
        <CardHeader>
          <CardTitle>Item Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
            <DonutChart
                className="mt-6 h-72"
                data={itemsData}
                category="value"
                index="name"
                valueFormatter={valueFormatter}
                colors={['green', 'stone']}
                showLabel={true}
            />
        </CardContent>
      </Card>
    </div>
  );
}
