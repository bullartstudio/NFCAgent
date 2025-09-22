import { ThemeProvider } from '../ThemeProvider';
import { Dashboard } from '../Dashboard';
import { Header } from '../Header';

export default function DashboardExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto p-6">
          <Dashboard />
        </main>
      </div>
    </ThemeProvider>
  );
}