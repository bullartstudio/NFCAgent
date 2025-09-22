import { ThemeProvider } from '../ThemeProvider';
import { ProfileBuilder } from '../ProfileBuilder';
import { Header } from '../Header';

export default function ProfileBuilderExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto p-6">
          <ProfileBuilder />
        </main>
      </div>
    </ThemeProvider>
  );
}