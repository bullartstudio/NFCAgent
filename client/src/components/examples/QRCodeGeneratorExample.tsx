import { ThemeProvider } from '../ThemeProvider';
import { QRCodeGenerator } from '../QRCodeGenerator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function QRCodeGeneratorExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background p-6">
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Generator Kodu QR</CardTitle>
          </CardHeader>
          <CardContent>
            <QRCodeGenerator profileUrl="https://agentlink.pl/p/jan-kowalski" />
          </CardContent>
        </Card>
      </div>
    </ThemeProvider>
  );
}