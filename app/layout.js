import './globals.css';
import { AuthProvider, FavoritesProvider, ToastProvider } from '@/store/AppStore';
import { ThemeProvider } from '@/store/ThemeStore';
import Navbar from '@/components/layout/Navbar';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import ThemeInitializer from '@/components/ThemeInitializer';

export const metadata = {
  title: 'BuyCoon! — Premium Secondhand Marketplace',
  description:
    'Buy and sell pre-owned items at a premium level. BuyCoon! connects local buyers and sellers across Panama.',
  icons: { icon: '/logos/icon-purple.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body>
        <ThemeInitializer />
        <ThemeProvider>
          <AuthProvider>
            <FavoritesProvider>
              <ToastProvider>
                <div className="bg-aura" aria-hidden="true" />
                <AnnouncementBar />
                <Navbar />
                {children}
              </ToastProvider>
            </FavoritesProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}