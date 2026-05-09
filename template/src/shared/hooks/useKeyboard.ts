import { Keyboard } from 'react-native';
import { useEffect, useState } from 'react';

export type UseKeyboardReturn = {
  isKeyboardVisible: boolean;
  keyboardHeight: number;
  dismissKeyboard: () => void;
};

export function useKeyboard(): UseKeyboardReturn {
  const [isKeyboardVisible, setIsKeyboardVisible] = useState<boolean>(false);
  const [keyboardHeight, setKeyboardHeight] = useState<number>(0);

  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', (event) => {
      setIsKeyboardVisible(true);
      setKeyboardHeight(event.endCoordinates.height);
    });

    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      setIsKeyboardVisible(false);
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return {
    isKeyboardVisible,
    keyboardHeight,
    dismissKeyboard: (): void => Keyboard.dismiss(),
  };
}
