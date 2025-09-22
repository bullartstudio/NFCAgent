import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Target, 
  Info, 
  CheckCircle, 
  AlertCircle,
  ExternalLink,
  Save,
  Eye,
  BarChart3,
  Users,
  MousePointer,
  Zap,
  HelpCircle
} from 'lucide-react';

interface PixelConfig {
  metaPixelId: string;
  googleAnalyticsId: string;
  isMetaPixelActive: boolean;
  isGoogleAnalyticsActive: boolean;
}

export function PixelHub() {
  // TODO: Replace with actual data from API
  const [pixelConfig, setPixelConfig] = useState<PixelConfig>({
    metaPixelId: '',
    googleAnalyticsId: '',
    isMetaPixelActive: false,
    isGoogleAnalyticsActive: false
  });

  const [isEditing, setIsEditing] = useState(false);
  const [savedSuccessfully, setSavedSuccessfully] = useState(false);

  const handleInputChange = (field: keyof PixelConfig, value: string | boolean) => {
    setPixelConfig(prev => ({ ...prev, [field]: value }));
    console.log(`Updated ${field}:`, value);
  };

  const handleSave = () => {
    console.log('Saving pixel configuration:', pixelConfig);
    // TODO: Implement actual save functionality
    setSavedSuccessfully(true);
    setIsEditing(false);
    setTimeout(() => setSavedSuccessfully(false), 3000);
  };

  const handleTest = (pixelType: 'meta' | 'google') => {
    console.log(`Testing ${pixelType} pixel configuration`);
    // TODO: Implement pixel testing functionality
  };

  // Mock analytics data
  const analyticsData = {
    metaPixel: {
      events: 245,
      audiences: 3,
      activeAds: 2
    },
    googleAnalytics: {
      sessions: 1284,
      conversions: 47,
      goals: 5
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Target className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-serif font-bold">Pixel Hub</h1>
            <Badge variant="secondary" className="text-xs">Kluczowa funkcja</Badge>
          </div>
          <p className="text-muted-foreground">
            Integruj własne piksele marketingowe dla zaawansowanego retargetingu
          </p>
        </div>
        <div className="flex gap-2">
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)} data-testid="button-edit-pixels">
              <Target className="mr-2 h-4 w-4" />
              Konfiguruj piksele
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsEditing(false)} data-testid="button-cancel-edit">
                Anuluj
              </Button>
              <Button onClick={handleSave} data-testid="button-save-pixels">
                <Save className="mr-2 h-4 w-4" />
                Zapisz
              </Button>
            </div>
          )}
        </div>
      </div>

      {savedSuccessfully && (
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">
            Konfiguracja pikseli została zapisana pomyślnie!
          </AlertDescription>
        </Alert>
      )}

      {/* Key Differentiator Highlight */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-2">Twoje dane, Twoja kontrola</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                W przeciwieństwie do konkurencji, AgentLink pozwala Ci używać własnych pikseli marketingowych. 
                Buduj niezależne zasoby danych, prowadź kampanie retargetingowe i zachowaj pełną kontrolę 
                nad swoimi danymi marketingowymi.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="config" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="config">Konfiguracja</TabsTrigger>
          <TabsTrigger value="analytics">Analityka</TabsTrigger>
          <TabsTrigger value="help">Pomoc</TabsTrigger>
        </TabsList>

        <TabsContent value="config" className="space-y-6">
          {/* Meta Pixel Configuration */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img 
                    src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJDNi40NzcgMiAyIDYuNDc3IDIgMTJTNi40NzcgMjIgMTIgMjJTMjIgMTcuNTIzIDIyIDEyUzE3LjUyMyAyIDEyIDJaTTE2IDE2SDE2TDE0IDEyTDE2IDhIOFYxNkgxNloiIGZpbGw9IiMxODc3RjIiLz4KPC9zdmc+" 
                    alt="Meta" 
                    className="w-6 h-6"
                  />
                  <div>
                    <CardTitle>Meta Pixel (Facebook)</CardTitle>
                    <CardDescription>Śledź konwersje i buduj audiences dla reklam na Meta</CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {pixelConfig.isMetaPixelActive ? (
                    <Badge className="bg-green-500 hover:bg-green-600">Aktywny</Badge>
                  ) : (
                    <Badge variant="secondary">Nieaktywny</Badge>
                  )}
                  {pixelConfig.metaPixelId && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleTest('meta')}
                      data-testid="button-test-meta"
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      Test
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="metaPixelId">ID Meta Pixel</Label>
                <Input
                  id="metaPixelId"
                  value={pixelConfig.metaPixelId}
                  onChange={(e) => handleInputChange('metaPixelId', e.target.value)}
                  placeholder="np. 123456789012345"
                  disabled={!isEditing}
                  data-testid="input-meta-pixel-id"
                />
                <p className="text-xs text-muted-foreground">
                  Znajdziesz go w Menedżerze reklam Meta → Menedżer zdarzeń → Twój piksel
                </p>
              </div>
              
              {pixelConfig.metaPixelId && (
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    Pixel zostanie automatycznie dodany do Twojego profilu. Każda wizyta będzie śledzona jako zdarzenie "PageView".
                  </AlertDescription>
                </Alert>
              )}
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" asChild data-testid="link-meta-help">
                  <a href="https://business.facebook.com/events_manager2" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Otwórz Meta Events Manager
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Google Analytics Configuration */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img 
                    src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTYgNkwxMiAxMEw4IDZMMTIgMloiIGZpbGw9IiNGNDQzMzYiLz4KPHBhdGggZD0iTTEyIDEwTDE2IDE0TDEyIDE4TDggMTRMMTIgMTBaIiBmaWxsPSIjRUE0MzM1Ii8+CjxwYXRoIGQ9Ik0xMiAxOEwxNiAyMkwxMiAyNkw4IDIyTDEyIDE4WiIgZmlsbD0iI0ZCQkMwNCIvPgo8L3N2Zz4K" 
                    alt="Google Analytics" 
                    className="w-6 h-6"
                  />
                  <div>
                    <CardTitle>Google Analytics 4</CardTitle>
                    <CardDescription>Analizuj ruch i zachowania użytkowników na profilu</CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {pixelConfig.isGoogleAnalyticsActive ? (
                    <Badge className="bg-green-500 hover:bg-green-600">Aktywny</Badge>
                  ) : (
                    <Badge variant="secondary">Nieaktywny</Badge>
                  )}
                  {pixelConfig.googleAnalyticsId && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleTest('google')}
                      data-testid="button-test-google"
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      Test
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="googleAnalyticsId">ID pomiaru Google Analytics 4</Label>
                <Input
                  id="googleAnalyticsId"
                  value={pixelConfig.googleAnalyticsId}
                  onChange={(e) => handleInputChange('googleAnalyticsId', e.target.value)}
                  placeholder="np. G-XXXXXXXXXX"
                  disabled={!isEditing}
                  data-testid="input-google-analytics-id"
                />
                <p className="text-xs text-muted-foreground">
                  Znajdziesz go w Google Analytics → Administracja → Strumienie danych → Twoja strona
                </p>
              </div>
              
              {pixelConfig.googleAnalyticsId && (
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    Google Analytics będzie śledzić wszystkie interakcje na Twoim profilu, w tym wyświetlenia, kliknięcia i wypełnienie formularza.
                  </AlertDescription>
                </Alert>
              )}
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" asChild data-testid="link-google-help">
                  <a href="https://analytics.google.com" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Otwórz Google Analytics
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Integration Status */}
          <Card>
            <CardHeader>
              <CardTitle>Status integracji</CardTitle>
              <CardDescription>Przegląd aktywnych pikseli i ich działania</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${pixelConfig.metaPixelId ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <span className="font-medium">Meta Pixel</span>
                  </div>
                  <Badge variant={pixelConfig.metaPixelId ? "default" : "secondary"}>
                    {pixelConfig.metaPixelId ? 'Skonfigurowany' : 'Nie skonfigurowany'}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${pixelConfig.googleAnalyticsId ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <span className="font-medium">Google Analytics</span>
                  </div>
                  <Badge variant={pixelConfig.googleAnalyticsId ? "default" : "secondary"}>
                    {pixelConfig.googleAnalyticsId ? 'Skonfigurowany' : 'Nie skonfigurowany'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Mock Analytics Data */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <img 
                    src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJDNi40NzcgMiAyIDYuNDc3IDIgMTJTNi40NzcgMjIgMTIgMjJTMjIgMTcuNTIzIDIyIDEyUzE3LjUyMyAyIDEyIDJaTTE2IDE2SDE2TDE0IDEyTDE2IDhIOFYxNkgxNloiIGZpbGw9IiMxODc3RjIiLz4KPC9zdmc+" 
                    alt="Meta" 
                    className="w-5 h-5"
                  />
                  Meta Pixel Analytics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MousePointer className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Zdarzenia</span>
                    </div>
                    <span className="font-bold" data-testid="meta-events">{analyticsData.metaPixel.events}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Audiences</span>
                    </div>
                    <span className="font-bold" data-testid="meta-audiences">{analyticsData.metaPixel.audiences}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Aktywne reklamy</span>
                    </div>
                    <span className="font-bold" data-testid="meta-active-ads">{analyticsData.metaPixel.activeAds}</span>
                  </div>
                </div>
                
                <Button variant="outline" size="sm" className="w-full" data-testid="button-view-meta-analytics">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Zobacz w Meta Ads Manager
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <img 
                    src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTYgNkwxMiAxMEw4IDZMMTIgMloiIGZpbGw9IiNGNDQzMzYiLz4KPHBhdGggZD0iTTEyIDEwTDE2IDE0TDEyIDE4TDggMTRMMTIgMTBaIiBmaWxsPSIjRUE0MzM1Ii8+CjxwYXRoIGQ9Ik0xMiAxOEwxNiAyMkwxMiAyNkw4IDIyTDEyIDE4WiIgZmlsbD0iI0ZCQkMwNCIvPgo8L3N2Zz4K" 
                    alt="Google Analytics" 
                    className="w-5 h-5"
                  />
                  Google Analytics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Sesje</span>
                    </div>
                    <span className="font-bold" data-testid="google-sessions">{analyticsData.googleAnalytics.sessions}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Konwersje</span>
                    </div>
                    <span className="font-bold" data-testid="google-conversions">{analyticsData.googleAnalytics.conversions}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Cele</span>
                    </div>
                    <span className="font-bold" data-testid="google-goals">{analyticsData.googleAnalytics.goals}</span>
                  </div>
                </div>
                
                <Button variant="outline" size="sm" className="w-full" data-testid="button-view-google-analytics">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Zobacz w Google Analytics
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="help" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HelpCircle className="h-5 w-5" />
                Jak skonfigurować piksele?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Meta Pixel (Facebook)</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Zaloguj się do Meta Ads Manager</li>
                    <li>Przejdź do Events Manager → Piksele</li>
                    <li>Skopiuj ID piksela (ciąg cyfr)</li>
                    <li>Wklej go w pole "ID Meta Pixel" powyżej</li>
                    <li>Zapisz konfigurację</li>
                  </ol>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Google Analytics 4</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Zaloguj się do Google Analytics</li>
                    <li>Przejdź do Administracja → Strumienie danych</li>
                    <li>Wybierz swoją stronę i skopiuj "ID pomiaru" (G-XXXXXXXXXX)</li>
                    <li>Wklej go w pole "ID pomiaru Google Analytics 4" powyżej</li>
                    <li>Zapisz konfigurację</li>
                  </ol>
                </div>
              </div>
              
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Ważne:</strong> Po zapisaniu konfiguracji, piksele będą automatycznie aktywne na Twoim profilu. 
                  Sprawdź ich działanie w odpowiednich panelach analitycznych.
                </AlertDescription>
              </Alert>
              
              <div className="grid gap-2">
                <Button variant="outline" size="sm" asChild data-testid="link-meta-docs">
                  <a href="https://developers.facebook.com/docs/facebook-pixel" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Dokumentacja Meta Pixel
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild data-testid="link-google-docs">
                  <a href="https://support.google.com/analytics/answer/9304153" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Dokumentacja Google Analytics 4
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}