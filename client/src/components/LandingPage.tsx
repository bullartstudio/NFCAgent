import { ArrowRight, Shield, QrCode, Target, BarChart3, Users, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import heroImage from '@assets/generated_images/Professional_insurance_agent_networking_4dd4f025.png';
import { Link } from 'wouter';

export function LandingPage() {
  const features = [
    {
      icon: QrCode,
      title: 'Cyfrowe Profile NFC',
      description: 'Twórz profesjonalne profile cyfrowe z kartami NFC i kodami QR dla łatwego networkingu.'
    },
    {
      icon: Target,
      title: 'Pixel Hub - Kluczowa Funkcja',
      description: 'Integruj własne piksele Meta i Google Analytics dla zaawansowanego retargetingu.'
    },
    {
      icon: Users,
      title: 'Zarządzanie Leadami',
      description: 'Przechwytuj i zarządzaj leadami z formularzy kontaktowych w jednym miejscu.'
    },
    {
      icon: BarChart3,
      title: 'Analityka i Raportowanie',
      description: 'Śledź wyświetlenia profilu, konwersje i skuteczność kampanii marketingowych.'
    }
  ];

  const testimonials = [
    {
      name: 'Anna Kowalska',
      role: 'Agent Ubezpieczeniowy, Allianz',
      content: 'AgentLink całkowicie zmienił sposób, w jaki pozyskuję klientów. Retargeting przez własne piksele to przełom!'
    },
    {
      name: 'Marek Nowak',
      role: 'Broker Ubezpieczeniowy',
      content: 'Profesjonalne profile NFC i łatwe zarządzanie leadami. Konwersje wzrosły o 40% w ciągu miesiąca.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 to-background/50 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        ></div>
        
        <div className="container relative z-20">
          <div className="max-w-2xl">
            <Badge variant="secondary" className="mb-4">Nowa Era Marketingu Ubezpieczeniowego</Badge>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
              Daj każdemu agentowi możliwości retargetingu 
              <span className="text-primary">na poziomie enterprise</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Przekształć każde spotkanie w cyfrowy zasób. Profesjonalne profile NFC z integracją 
              pikseli marketingowych dla agentów ubezpieczeniowych.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90" asChild data-testid="button-start-trial">
                <Link href="/dashboard">
                  Rozpocznij bezpłatny okres próbny
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20" data-testid="button-demo">
                Zobacz demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Wszystko czego potrzebujesz do skutecznego marketingu
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Kompleksowa platforma zaprojektowana specjalnie dla branży ubezpieczeniowej
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover-elevate">
                <CardHeader>
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Key Differentiator */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-8">
              <Zap className="h-5 w-5" />
              <span className="font-medium">Kluczowy Wyróżnik</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Pixel Hub - Twoje własne piksele, Twoje dane
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              W przeciwieństwie do konkurencji, która zamyka Cię w swoim ekosystemie, 
              AgentLink pozwala wprowadzić własne identyfikatory Meta Pixel i Google Analytics. 
              Buduj własne, niezależne zasoby danych marketingowych.
            </p>
            <Button size="lg" variant="outline" data-testid="button-learn-pixel">
              Dowiedz się więcej o Pixel Hub
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Zaufali nam agenci z całej Polski
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover-elevate">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-6 italic">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Gotowy na rozpoczęcie?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Dołącz do setek agentów, którzy już zwiększyli swoje konwersje z AgentLink
          </p>
          <Button size="lg" variant="secondary" asChild data-testid="button-cta-signup">
            <Link href="/dashboard">
              Rozpocznij za darmo
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}