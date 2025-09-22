import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Eye, 
  MousePointer, 
  Target,
  Calendar,
  Download,
  RefreshCw,
  QrCode,
  Link as LinkIcon,
  Mail
} from 'lucide-react';

interface AnalyticsData {
  period: string;
  profileViews: number;
  uniqueVisitors: number;
  formSubmissions: number;
  clickThroughRate: number;
  conversionRate: number;
  topSources: Array<{ name: string; visits: number; percentage: number }>;
  dailyStats: Array<{ date: string; views: number; leads: number }>;
  deviceBreakdown: Array<{ device: string; percentage: number }>;
}

export function Analytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // TODO: Replace with real data from API
  const analyticsData: AnalyticsData = {
    period: selectedPeriod,
    profileViews: 1284,
    uniqueVisitors: 892,
    formSubmissions: 47,
    clickThroughRate: 8.5,
    conversionRate: 5.3,
    topSources: [
      { name: 'QR Code', visits: 542, percentage: 42 },
      { name: 'Direct Link', visits: 385, percentage: 30 },
      { name: 'Social Media', visits: 231, percentage: 18 },
      { name: 'Email', visits: 126, percentage: 10 }
    ],
    dailyStats: [
      { date: '15 Jan', views: 45, leads: 3 },
      { date: '14 Jan', views: 38, leads: 2 },
      { date: '13 Jan', views: 52, leads: 4 },
      { date: '12 Jan', views: 41, leads: 1 },
      { date: '11 Jan', views: 33, leads: 2 },
      { date: '10 Jan', views: 47, leads: 3 },
      { date: '09 Jan', views: 39, leads: 2 }
    ],
    deviceBreakdown: [
      { device: 'Mobile', percentage: 68 },
      { device: 'Desktop', percentage: 25 },
      { device: 'Tablet', percentage: 7 }
    ]
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    console.log('Refreshing analytics data...');
    // TODO: Implement actual data refresh
    setTimeout(() => setIsRefreshing(false), 2000);
  };

  const handleExport = () => {
    console.log('Exporting analytics data...');
    // TODO: Implement data export functionality
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('pl-PL').format(num);
  };

  const getSourceIcon = (source: string) => {
    switch (source) {
      case 'QR Code': return <QrCode className="h-4 w-4" />;
      case 'Direct Link': return <LinkIcon className="h-4 w-4" />;
      case 'Social Media': return <Users className="h-4 w-4" />;
      case 'Email': return <Mail className="h-4 w-4" />;
      default: return <Eye className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold">Analityka</h1>
          <p className="text-muted-foreground mt-1">
            Szczegółowe statystyki Twojego profilu i aktywności leadów
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40" data-testid="select-period">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Ostatnie 7 dni</SelectItem>
              <SelectItem value="30d">Ostatnie 30 dni</SelectItem>
              <SelectItem value="90d">Ostatnie 90 dni</SelectItem>
              <SelectItem value="1y">Ostatni rok</SelectItem>
            </SelectContent>
          </Select>
          
          <Button 
            variant="outline" 
            onClick={handleRefresh} 
            disabled={isRefreshing}
            data-testid="button-refresh"
          >
            <RefreshCw className={`mr-2 h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Odśwież
          </Button>
          
          <Button variant="outline" onClick={handleExport} data-testid="button-export">
            <Download className="mr-2 h-4 w-4" />
            Eksportuj
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Wyświetlenia profilu</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-profile-views">
              {formatNumber(analyticsData.profileViews)}
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12.5%</span> vs poprzedni okres
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unikalni użytkownicy</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-unique-visitors">
              {formatNumber(analyticsData.uniqueVisitors)}
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8.2%</span> vs poprzedni okres
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Formularze</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-form-submissions">
              {formatNumber(analyticsData.formSubmissions)}
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+15.3%</span> vs poprzedni okres
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CTR</CardTitle>
            <MousePointer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-ctr">
              {analyticsData.clickThroughRate}%
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+2.1%</span> vs poprzedni okres
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Konwersje</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-conversion-rate">
              {analyticsData.conversionRate}%
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+3.7%</span> vs poprzedni okres
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Przegląd</TabsTrigger>
          <TabsTrigger value="sources">Źródła ruchu</TabsTrigger>
          <TabsTrigger value="devices">Urządzenia</TabsTrigger>
          <TabsTrigger value="trends">Trendy</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Daily Stats Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Statystyki dzienne</CardTitle>
                <CardDescription>
                  Wyświetlenia profilu i leady w ostatnich 7 dniach
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analyticsData.dailyStats.map((day, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{day.date}</span>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-primary rounded-full"></div>
                          <span className="text-sm" data-testid={`daily-views-${index}`}>{day.views} wyświetleń</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="text-sm" data-testid={`daily-leads-${index}`}>{day.leads} leadów</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Performance Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Podsumowanie wydajności</CardTitle>
                <CardDescription>
                  Kluczowe wskaźniki w wybranym okresie
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4 text-blue-500" />
                      <span className="text-sm font-medium">Średnie wyświetlenia dzienne</span>
                    </div>
                    <span className="font-bold" data-testid="avg-daily-views">42.8</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-green-500" />
                      <span className="text-sm font-medium">Średnie leady dzienne</span>
                    </div>
                    <span className="font-bold" data-testid="avg-daily-leads">2.4</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-purple-500" />
                      <span className="text-sm font-medium">Najlepszy dzień</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">13 Jan</div>
                      <div className="text-xs text-muted-foreground">52 wyświetlenia, 4 leady</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sources" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Źródła ruchu</CardTitle>
              <CardDescription>
                Skąd pochodzą Twoi potencjalni klienci
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.topSources.map((source, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {getSourceIcon(source.name)}
                      <div>
                        <p className="font-medium" data-testid={`source-name-${index}`}>{source.name}</p>
                        <p className="text-sm text-muted-foreground">{source.percentage}% całego ruchu</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold" data-testid={`source-visits-${index}`}>{formatNumber(source.visits)}</p>
                      <div className="w-24 bg-muted rounded-full h-2 mt-1">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${source.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="devices" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Podział na urządzenia</CardTitle>
              <CardDescription>
                Jakich urządzeń używają Twoi odwiedzający
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {analyticsData.deviceBreakdown.map((device, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium" data-testid={`device-name-${index}`}>{device.device}</span>
                      <span className="font-bold" data-testid={`device-percentage-${index}`}>{device.percentage}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3">
                      <div 
                        className="bg-primary h-3 rounded-full transition-all duration-300" 
                        style={{ width: `${device.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">Insights mobilne</h4>
                <p className="text-sm text-blue-700">
                  68% Twoich odwiedzających używa urządzeń mobilnych. Upewnij się, 
                  że Twój profil jest zoptymalizowany pod kątem wyświetlania na telefonach.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Trendy i wzorce</CardTitle>
              <CardDescription>
                Analiza wzorców aktywności i trendów
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">📈 Trend wzrostowy</h4>
                  <p className="text-sm text-green-700">
                    Wyświetlenia profilu rosną średnio o 12% tygodniowo. 
                    Kontynuuj obecną strategię marketingową.
                  </p>
                </div>
                
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">⏰ Najlepsza pora</h4>
                  <p className="text-sm text-blue-700">
                    Największa aktywność występuje we wtorki i środy 
                    między 10:00 a 16:00.
                  </p>
                </div>
                
                <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-2">🎯 Najlepsza konwersja</h4>
                  <p className="text-sm text-purple-700">
                    QR kody mają najwyższą konwersję (7.2%). 
                    Rozważ zwiększenie ich wykorzystania.
                  </p>
                </div>
                
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <h4 className="font-semibold text-orange-800 mb-2">💡 Rekomendacja</h4>
                  <p className="text-sm text-orange-700">
                    Dodaj więcej treści wideo - profile z wideo 
                    mają 40% wyższą konwersję.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}