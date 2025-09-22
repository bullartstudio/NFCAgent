import { ThemeProvider } from '../ThemeProvider';
import { Analytics } from '../Analytics';
import { Header } from '../Header';

export default function AnalyticsExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto p-6">
          <Analytics />
        </main>
      </div>
    </ThemeProvider>
  );
}