import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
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
  Link as LinkIcon,
  Loader2,
  Tag
} from 'lucide-react';

import { QRCodeGenerator } from './QRCodeGenerator';

function generateVCard(profile: { name: string; title: string; company: string; email: string; phone: string; description: string; }) {
  // Prosty generator vCard 3.0
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${profile.name}`,
    `ORG:${profile.company}`,
    `TITLE:${profile.title}`,
    `TEL;TYPE=work,voice:${profile.phone}`,
    `EMAIL;TYPE=work:${profile.email}`,
    `NOTE:${profile.description}`,
    'END:VCARD'
  ].join('\r\n');
}

export function ProfileBuilder() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [profile, setProfile] = useState({
    name: '',
    title: '',
    company: '',
    email: '',
    phone: '',
    description: '',
    specialties: [] as string[]
  });
  
  const [newSpecialty, setNewSpecialty] = useState('');
  
  // Fetch existing profile
  const { data: existingProfile, isLoading: isLoadingProfile } = useQuery({
    queryKey: ['/api/agent-profile'],
    enabled: true,
    retry: false
  });
  
  // Update form when existing profile is loaded
  useEffect(() => {
    if (existingProfile && typeof existingProfile === 'object') {
      const profileData = existingProfile as any;
      setProfile({
        name: profileData.name || '',
        title: profileData.title || '',
        company: profileData.company || '',
        email: profileData.email || '',
        phone: profileData.phone || '',
        description: profileData.description || '',
        specialties: profileData.specialties || []
      });
    }
  }, [existingProfile]);
  
  // Save profile mutation
  const saveProfileMutation = useMutation({
    mutationFn: async (profileData: any) => {
      const response = await fetch('/api/agent-profile', {
        method: 'POST',
        body: JSON.stringify(profileData),
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to save profile');
      }
      
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Profil zapisany",
        description: "Twój profil został pomyślnie zapisany."
      });
      queryClient.invalidateQueries({ queryKey: ['/api/agent-profile'] });
    },
    onError: (error: any) => {
      toast({
        title: "Błąd",
        description: error.message || "Nie udało się zapisać profilu.",
        variant: "destructive"
      });
    }
  });

  const [previewMode, setPreviewMode] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };
  
  const addSpecialty = () => {
    if (newSpecialty.trim() && !profile.specialties.includes(newSpecialty.trim())) {
      setProfile(prev => ({
        ...prev,
        specialties: [...prev.specialties, newSpecialty.trim()]
      }));
      setNewSpecialty('');
    }
  };
  
  const removeSpecialty = (specialty: string) => {
    setProfile(prev => ({
      ...prev,
      specialties: prev.specialties.filter(s => s !== specialty)
    }));
  };

  const handleSave = () => {
    if (!profile.name || !profile.title || !profile.company || !profile.phone || !profile.email) {
      toast({
        title: "Błąd walidacji",
        description: "Wszystkie podstawowe pola są wymagane.",
        variant: "destructive"
      });
      return;
    }
    
    saveProfileMutation.mutate(profile);
  };

  const handleAvatarUpload = () => {
    console.log('Avatar upload triggered');
    // TODO: Implement actual file upload
  };

  if (previewMode) {
    const handleDownloadVCard = () => {
      const vcard = generateVCard(profile);
      const blob = new Blob([vcard], { type: 'text/vcard' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${profile.name || 'wizytowka'}.vcf`;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 100);
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-serif font-bold">Podgląd profilu</h1>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setPreviewMode(false)} data-testid="button-edit-mode">
              Edytuj
            </Button>
            <Button variant="outline" onClick={handleDownloadVCard} data-testid="button-download-vcard">
              Pobierz vCard
            </Button>
            {(existingProfile as any)?.profileUrl ? (
              <QRCodeGenerator profileUrl={(existingProfile as any).profileUrl} />
            ) : (
              <QRCodeGenerator profileUrl={`https://agentlink.pl/p/${profile.name.toLowerCase().replace(/\s+/g, '-')}`} />
            )}
          </div>
        </div>

        {/* Profile Preview */}
        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8">
            <div className="text-center space-y-6">
              <Avatar className="w-32 h-32 mx-auto">
                <AvatarImage src="" />
                <AvatarFallback className="text-2xl">
                  {profile.name ? profile.name.split(' ').map(n => n[0]).join('') : 'NA'}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-serif font-bold" data-testid="preview-name">
                  {profile.name}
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
                  {profile.description}
                </p>
                {profile.specialties.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2">Specjalizacje</h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.specialties.map((specialty, index) => (
                        <Badge key={index} variant="secondary">{specialty}</Badge>
                      ))}
                    </div>
                  </div>
                )}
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
          <Button 
            onClick={handleSave} 
            disabled={saveProfileMutation.isPending || isLoadingProfile}
            data-testid="button-save"
          >
            {saveProfileMutation.isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}
            {saveProfileMutation.isPending ? 'Zapisywanie...' : 'Zapisz'}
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
                  <AvatarImage src="" />
                  <AvatarFallback className="text-lg">
                    {profile.name ? profile.name.split(' ').map(n => n[0]).join('') : 'NA'}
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

              <div className="space-y-2">
                <Label htmlFor="name">Imię i nazwisko</Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="np. Jan Kowalski"
                  data-testid="input-name"
                />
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
                <Label htmlFor="description">Opis</Label>
                <Textarea
                  id="description"
                  value={profile.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Opowiedz o sobie i swoim doświadczeniu..."
                  rows={4}
                  data-testid="textarea-description"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="specialties">Specjalizacje</Label>
                <div className="flex gap-2">
                  <Input
                    id="specialty-input"
                    value={newSpecialty}
                    onChange={(e) => setNewSpecialty(e.target.value)}
                    placeholder="np. Ubezpieczenia na życie"
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSpecialty())}
                    data-testid="input-specialty"
                  />
                  <Button type="button" onClick={addSpecialty} variant="outline">
                    <Tag className="w-4 h-4 mr-2" />
                    Dodaj
                  </Button>
                </div>
                {profile.specialties.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {profile.specialties.map((specialty, index) => (
                      <Badge 
                        key={index} 
                        variant="secondary" 
                        className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
                        onClick={() => removeSpecialty(specialty)}
                      >
                        {specialty} ×
                      </Badge>
                    ))}
                  </div>
                )}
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
                  {(existingProfile as any)?.profileUrl || `https://agentlink.pl/p/${profile.name.toLowerCase().replace(/\s+/g, '-')}`}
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