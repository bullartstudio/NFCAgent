import { ThemeProvider } from '../ThemeProvider';
import { LeadManager } from '../LeadManager';
import { Header } from '../Header';

export default function LeadManagerExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto p-6">
          <LeadManager />
        </main>
      </div>
    </ThemeProvider>
  );
}