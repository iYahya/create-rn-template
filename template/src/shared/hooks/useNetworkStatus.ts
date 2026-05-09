import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';

export type UseNetworkStatusReturn = {
  isConnected: boolean;
  isInternetReachable: boolean | null;
  connectionType: string | null;
};

export function useNetworkStatus(): UseNetworkStatusReturn {
  const [isConnected, setIsConnected] = useState<boolean>(true);
  const [isInternetReachable, setIsInternetReachable] = useState<boolean | null>(null);
  const [connectionType, setConnectionType] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(Boolean(state.isConnected));
      setIsInternetReachable(state.isInternetReachable);
      setConnectionType(state.type === 'unknown' ? null : state.type);
    });

    return () => unsubscribe();
  }, []);

  return { isConnected, isInternetReachable, connectionType };
}
