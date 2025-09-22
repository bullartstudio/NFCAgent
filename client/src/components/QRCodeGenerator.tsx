import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { QrCode, Download, Copy, Check } from 'lucide-react';
import QRCode from 'qrcode';

interface QRCodeGeneratorProps {
  profileUrl: string;
}

export function QRCodeGenerator({ profileUrl }: QRCodeGeneratorProps) {
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const generateQRCode = async () => {
    try {
      const url = await QRCode.toDataURL(profileUrl, {
        errorCorrectionLevel: 'M',
        margin: 1,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        },
        width: 512
      });
      setQrCodeUrl(url);
    } catch (error) {
      console.error('Error generating QR code:', error);
    }
  };

  useEffect(() => {
    if (isOpen && !qrCodeUrl) {
      generateQRCode();
    }
  }, [isOpen, profileUrl]);

  const handleDownload = () => {
    if (qrCodeUrl) {
      const link = document.createElement('a');
      link.href = qrCodeUrl;
      link.download = 'moj-profil-qr-kod.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      console.log('QR code downloaded');
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      console.log('Profile URL copied to clipboard');
    } catch (error) {
      console.error('Failed to copy URL:', error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" data-testid="button-qr-generator">
          <QrCode className="mr-2 h-4 w-4" />
          Kod QR
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Kod QR profilu</DialogTitle>
          <DialogDescription>
            Udostępnij swój profil za pomocą kodu QR lub linku
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* QR Code Display */}
          <div className="flex justify-center">
            {qrCodeUrl ? (
              <div className="bg-white p-4 rounded-lg border">
                <img 
                  src={qrCodeUrl} 
                  alt="QR Code" 
                  className="w-48 h-48"
                  data-testid="qr-code-image"
                />
              </div>
            ) : (
              <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
                <QrCode className="w-12 h-12 text-muted-foreground" />
              </div>
            )}
          </div>

          {/* Profile URL */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Link do profilu:</label>
            <div className="flex gap-2">
              <div className="flex-1 p-2 bg-muted rounded text-sm font-mono truncate" data-testid="profile-url-display">
                {profileUrl}
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleCopyUrl}
                data-testid="button-copy-url"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button 
              onClick={handleDownload} 
              disabled={!qrCodeUrl}
              className="flex-1"
              data-testid="button-download-qr"
            >
              <Download className="mr-2 h-4 w-4" />
              Pobierz QR
            </Button>
            <Button 
              variant="outline" 
              onClick={() => console.log('Print QR code triggered')}
              disabled={!qrCodeUrl}
              data-testid="button-print-qr"
            >
              Drukuj
            </Button>
          </div>

          <div className="text-xs text-muted-foreground text-center">
            <p>Kod QR można umieścić na wizytówkach, ulotkach lub wysłać przez e-mail.</p>
            <p className="mt-1">Skanowanie przeniesie bezpośrednio do Twojego profilu.</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}