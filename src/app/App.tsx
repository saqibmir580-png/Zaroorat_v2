import React, { useState, useEffect } from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import { MockPlatformProvider } from './state/MockPlatformContext';
import { SplashScreen } from './components/ui/SplashScreen';
import '../styles/fonts.css';
import '../styles/theme.css';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // Show splash for 2 seconds
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <MockPlatformProvider>
      <RouterProvider router={router} />
    </MockPlatformProvider>
  );
}
