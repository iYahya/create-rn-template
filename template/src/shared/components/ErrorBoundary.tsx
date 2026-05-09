import React from 'react';
import { Text, View } from 'react-native';
import { config } from '@shared/constants/config';
import { logger } from '@shared/utils/logger';

type Props = { children: React.ReactNode };
type State = { hasError: boolean };

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    logger.error('Unhandled render error', error);
    if (config.sentryDsn) {
      // SECURITY: Sentry reporting hook point for production.
    }
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text>Something went wrong. Please restart the app.</Text>
        </View>
      );
    }
    return this.props.children;
  }
}
