import type { Metadata } from "next";
import { Box } from '@mui/material';
import { ThemeRegistry } from '@/theme/ThemeRegistry';
import { LocaleProvider } from '@/context/LocaleContext';
import { NewYearAnimations } from '@/components/NewYearAnimations';
import "./globals.css";

export const metadata: Metadata = {
  title: "Secret Santa 🎊 - Saint-Sylvestre",
  description: "Organisez votre échange de cadeaux Secret Santa pour la nouvelle année",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        {/* Google Fonts: Montserrat, Playfair Display, Great Vibes */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Playfair+Display:wght@400;600;700&family=Great+Vibes&display=swap"
        />
      </head>
      <body>
        <ThemeRegistry>
          <LocaleProvider>
            {/* Animations festives Saint-Sylvestre */}
            <NewYearAnimations />

            {/* Contenu principal */}
            <Box
              component="main"
              sx={{
                position: 'relative',
                zIndex: 10,
                minHeight: '100vh',
              }}
            >
              {children}
            </Box>
          </LocaleProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
