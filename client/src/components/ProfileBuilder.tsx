import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  Mail, 
  Phone, 
  Building, 
  Globe, 
  Upload,
  Eye,
  Save,
  QrCode,
  Video,
  FileText,
  Link as LinkIcon
} from 'lucide-react';
import { QRCodeGenerator } from './QRCodeGenerator';

export function ProfileBuilder() {
  // TODO: Replace with actual form state management
  const [profile, setProfile] = useState({
    firstName: 'Jan',
    lastName: 'Kowalski',
    title: 'Agent Ubezpieczeniowy',
    company: 'Allianz Polska',
    email: 'jan.kowalski@allianz.pl',
    phone: '+48 123 456 789',
    bio: 'Doświadczony agent ubezpieczeniowy z 10-letnim stażem. Specjalizuję się w ubezpieczeniach biznesowych i osobistych.',
    website: 'https://jankowalski-agent.pl',
    avatar: ''
  });

  const [previewMode, setPreviewMode] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
    console.log(`Updated ${field}:`, value);
  };

  const handleSave = () => {
    console.log('Saving profile:', profile);
    // TODO: Implement actual save functionality
  };

  const handleAvatarUpload = () => {
    console.log('Avatar upload triggered');
    // TODO: Implement actual file upload
  };

  if (previewMode) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-serif font-bold">Podgląd profilu</h1>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setPreviewMode(false)} data-testid="button-edit-mode">
              Edytuj
            </Button>
            <QRCodeGenerator profileUrl={`https://agentlink.pl/p/${profile.firstName.toLowerCase()}-${profile.lastName.toLowerCase()}`} />
          </div>
        </div>

        {/* Profile Preview */}
        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8">
            <div className="text-center space-y-6">
              <Avatar className="w-32 h-32 mx-auto">
                <AvatarImage src={profile.avatar} />
                <AvatarFallback className="text-2xl">
                  {profile.firstName[0]}{profile.lastName[0]}
                </AvatarFallback>
              </Avatar>
              
              <div>
                <h1 className="text-3xl font-serif font-bold" data-testid="preview-name">
                  {profile.firstName} {profile.lastName}
                </h1>
                <p className="text-xl text-muted-foreground mt-2" data-testid="preview-title">
                  {profile.title}
                </p>
                <p className="text-lg text-muted-foreground" data-testid="preview-company">
                  {profile.company}
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <Button variant="outline" size="sm" data-testid="button-preview-call">
                  <Phone className="mr-2 h-4 w-4" />
                  Zadzwoń
                </Button>
                <Button variant="outline" size="sm" data-testid="button-preview-email">
                  <Mail className="mr-2 h-4 w-4" />
                  E-mail
                </Button>
                <Button variant="outline" size="sm" data-testid="button-preview-website">
                  <Globe className="mr-2 h-4 w-4" />
                  Strona www
                </Button>
              </div>

              <div className="text-left">
                <h3 className="font-semibold mb-2">O mnie</h3>
                <p className="text-muted-foreground leading-relaxed" data-testid="preview-bio">
                  {profile.bio}
                </p>
              </div>

              <Card className="bg-muted/30">
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-4 text-center">Skontaktuj się ze mną</h3>
                  <div className="space-y-3">
                    <Input placeholder="Twoje imię i nazwisko" data-testid="input-contact-name" />
                    <Input placeholder="Adres e-mail" type="email" data-testid="input-contact-email" />
                    <Input placeholder="Numer telefonu" data-testid="input-contact-phone" />
                    <Textarea placeholder="Wiadomość" rows={3} data-testid="textarea-contact-message" />
                    <Button className="w-full" data-testid="button-contact-submit">
                      Wyślij wiadomość
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold">Kreator profilu</h1>
          <p className="text-muted-foreground mt-1">
            Stwórz profesjonalny profil cyfrowy dla swoich klientów
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setPreviewMode(true)} data-testid="button-preview">
            <Eye className="mr-2 h-4 w-4" />
            Podgląd
          </Button>
          <Button onClick={handleSave} data-testid="button-save">
            <Save className="mr-2 h-4 w-4" />
            Zapisz
          </Button>
        </div>
      </div>

      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basic">Podstawowe</TabsTrigger>
          <TabsTrigger value="contact">Kontakt</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
          <TabsTrigger value="advanced">Zaawansowane</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Informacje podstawowe</CardTitle>
              <CardDescription>
                Główne dane, które będą widoczne na Twoim profilu
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar Upload */}
              <div className="flex items-center gap-6">
                <Avatar className="w-24 h-24">
                  <AvatarImage src={profile.avatar} />
                  <AvatarFallback className="text-lg">
                    {profile.firstName[0]}{profile.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <Button variant="outline" onClick={handleAvatarUpload} data-testid="button-upload-avatar">
                    <Upload className="mr-2 h-4 w-4" />
                    Zmień zdjęcie
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">
                    JPG lub PNG, maksymalnie 2MB
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Imię</Label>
                  <Input
                    id="firstName"
                    value={profile.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    data-testid="input-first-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Nazwisko</Label>
                  <Input
                    id="lastName"
                    value={profile.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    data-testid="input-last-name"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Stanowisko</Label>
                <Input
                  id="title"
                  value={profile.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="np. Agent Ubezpieczeniowy, Broker"
                  data-testid="input-title"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="company">Firma</Label>
                <Input
                  id="company"
                  value={profile.company}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  placeholder="Nazwa firmy"
                  data-testid="input-company"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Opis</Label>
                <Textarea
                  id="bio"
                  value={profile.bio}
                  onChange={(e) => handleInputChange('bio', e.target.value)}
                  placeholder="Opowiedz o sobie i swoim doświadczeniu..."
                  rows={4}
                  data-testid="textarea-bio"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Dane kontaktowe</CardTitle>
              <CardDescription>
                Informacje do kontaktu, które będą widoczne dla klientów
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Adres e-mail</Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  data-testid="input-email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Numer telefonu</Label>
                <Input
                  id="phone"
                  value={profile.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="+48 123 456 789"
                  data-testid="input-phone"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="website">Strona internetowa</Label>
                <Input
                  id="website"
                  value={profile.website}
                  onChange={(e) => handleInputChange('website', e.target.value)}
                  placeholder="https://"
                  data-testid="input-website"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="media" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Multimedia</CardTitle>
              <CardDescription>
                Dodaj wideo przedstawiające lub inne materiały marketingowe
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                <Video className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-semibold mb-2">Dodaj film przedstawiający</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Film zwiększa zaufanie klientów o 70%
                </p>
                <Button variant="outline" data-testid="button-upload-video">
                  <Upload className="mr-2 h-4 w-4" />
                  Prześlij wideo
                </Button>
              </div>

              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-semibold mb-2">Broszury i materiały</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  PDF z ofertą ubezpieczeniową do pobrania
                </p>
                <Button variant="outline" data-testid="button-upload-brochure">
                  <Upload className="mr-2 h-4 w-4" />
                  Prześlij PDF
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Ustawienia zaawansowane</CardTitle>
              <CardDescription>
                Dodatkowe opcje personalizacji profilu
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <LinkIcon className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-primary">URL profilu</span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Twój profil będzie dostępny pod tym adresem:
                </p>
                <div className="bg-background p-3 rounded border font-mono text-sm" data-testid="profile-url">
                  https://agentlink.pl/p/{profile.firstName.toLowerCase()}-{profile.lastName.toLowerCase()}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Status profilu</Label>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Aktywny i publiczny</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}