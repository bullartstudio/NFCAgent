import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Users, 
  Eye, 
  MousePointer, 
  TrendingUp, 
  QrCode, 
  Settings,
  Plus,
  Calendar,
  Target
} from 'lucide-react';
import { Link } from 'wouter';

export function Dashboard() {
  // TODO: Replace with real data from API
  const stats = {
    profileViews: 1284,
    leads: 47,
    conversions: 12,
    clickRate: 8.5
  };

  const recentLeads = [
    { id: 1, name: 'Jan Kowalski', company: 'Tech Solutions', time: '2 godziny temu', status: 'new' },
    { id: 2, name: 'Anna Nowak', company: 'Marketing Pro', time: '5 godzin temu', status: 'contacted' },
    { id: 3, name: 'Marek Zieliński', company: 'Startup X', time: '1 dzień temu', status: 'qualified' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-500';
      case 'contacted': return 'bg-yellow-500';
      case 'qualified': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'new': return 'Nowy';
      case 'contacted': return 'Skontaktowany';
      case 'qualified': return 'Zakwalifikowany';
      default: return 'Nieznany';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Witaj ponownie! Oto przegląd Twojej aktywności.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" data-testid="button-view-profile">
            <Eye className="mr-2 h-4 w-4" />
            Zobacz profil
          </Button>
          <Button size="sm" asChild data-testid="button-edit-profile">
            <Link href="/profile">
              <Settings className="mr-2 h-4 w-4" />
              Edytuj profil
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Wyświetlenia profilu</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-profile-views">{stats.profileViews}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12%</span> w tym miesiącu
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nowe leady</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-leads">{stats.leads}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+5</span> w tym tygodniu
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Konwersje</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-conversions">{stats.conversions}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8%</span> vs poprzedni miesiąc
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CTR</CardTitle>
            <MousePointer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-ctr">{stats.clickRate}%</div>
            <p className="text-xs text-muted-foreground">
              Powyżej średniej branżowej
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Leads */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Ostatnie leady</CardTitle>
                <CardDescription>Najnowsze kontakty z Twojego profilu</CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild data-testid="button-view-all-leads">
                <Link href="/leads">Zobacz wszystkie</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentLeads.map((lead) => (
                <div key={lead.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(lead.status)}`}></div>
                    <div>
                      <p className="font-medium" data-testid={`lead-name-${lead.id}`}>{lead.name}</p>
                      <p className="text-sm text-muted-foreground">{lead.company}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className="text-xs">
                      {getStatusText(lead.status)}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">{lead.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Szybkie akcje</CardTitle>
            <CardDescription>Najczęściej używane funkcje</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start" variant="outline" asChild data-testid="button-quick-edit">
              <Link href="/profile">
                <Settings className="mr-2 h-4 w-4" />
                Edytuj profil
              </Link>
            </Button>
            
            <Button className="w-full justify-start" variant="outline" data-testid="button-quick-qr">
              <QrCode className="mr-2 h-4 w-4" />
              Pobierz kod QR
            </Button>
            
            <Button className="w-full justify-start" variant="outline" asChild data-testid="button-quick-pixel">
              <Link href="/pixel-hub">
                <Target className="mr-2 h-4 w-4" />
                Pixel Hub
              </Link>
            </Button>
            
            <Button className="w-full justify-start" variant="outline" asChild data-testid="button-quick-analytics">
              <Link href="/analytics">
                <TrendingUp className="mr-2 h-4 w-4" />
                Analityka
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Profile Completion */}
      <Card>
        <CardHeader>
          <CardTitle>Ukończenie profilu</CardTitle>
          <CardDescription>
            Kompletny profil zwiększa konwersje o 60%
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span>Postęp ukończenia</span>
              <span className="font-medium">75%</span>
            </div>
            <Progress value={75} className="h-2" data-testid="progress-profile" />
            
            <div className="grid gap-2 text-sm">
              <div className="flex items-center gap-2 text-green-600">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span>Podstawowe informacje dodane</span>
              </div>
              <div className="flex items-center gap-2 text-green-600">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span>Zdjęcie profilowe przesłane</span>
              </div>
              <div className="flex items-center gap-2 text-yellow-600">
                <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                <span>Piksele marketingowe do skonfigurowania</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <span>Film przedstawiający do dodania</span>
              </div>
            </div>
            
            <Button className="w-full" variant="outline" asChild data-testid="button-complete-profile">
              <Link href="/profile">
                Ukończ profil
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}