import { ThemeProvider } from '../ThemeProvider';
import { PixelHub } from '../PixelHub';
import { Header } from '../Header';

export default function PixelHubExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto p-6">
          <PixelHub />
        </main>
      </div>
    </ThemeProvider>
  );
}