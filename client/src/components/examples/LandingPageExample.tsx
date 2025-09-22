import { ThemeProvider } from '../ThemeProvider';
import { LandingPage } from '../LandingPage';
import { Header } from '../Header';

export default function LandingPageExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen">
        <Header />
        <LandingPage />
      </div>
    </ThemeProvider>
  );
}