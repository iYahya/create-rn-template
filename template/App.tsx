import React from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from '@shared/navigation/RootNavigator';
import { ThemedNavigationContainer } from '@shared/navigation/ThemedNavigationContainer';
import { ErrorBoundary } from '@shared/components/ErrorBoundary';
import { queryClient } from '@shared/api/queryClient';
import { ThemeProvider } from '@shared/theme/providers/ThemeProvider';
import { LocaleProvider } from '@shared/i18n/providers/LocaleProvider';
import { FontProvider } from '@shared/fonts/providers/FontProvider';
import { ToastProvider } from '@shared/components/AppToast/ToastProvider';

export default function App(): React.JSX.Element {
  return (
    <ErrorBoundary>
      <FontProvider>
        <LocaleProvider>
          <ThemeProvider>
            <SafeAreaProvider>
              <ToastProvider>
                <QueryClientProvider client={queryClient}>
                  <ThemedNavigationContainer>
                    <RootNavigator />
                  </ThemedNavigationContainer>
                </QueryClientProvider>
              </ToastProvider>
            </SafeAreaProvider>
          </ThemeProvider>
        </LocaleProvider>
      </FontProvider>
    </ErrorBoundary>
  );
}
