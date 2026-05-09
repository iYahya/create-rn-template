import { useCallback, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';

export type PickedImage = {
  uri: string;
  width: number;
  height: number;
  fileName?: string;
  fileSize?: number;
  mimeType?: string;
};

export type UseImagePickerReturn = {
  pickFromGallery: () => Promise<PickedImage | null>;
  isLoading: boolean;
};

const toPickedImage = (asset: ImagePicker.ImagePickerAsset): PickedImage => {
  const base: PickedImage = {
    uri: asset.uri,
    width: asset.width,
    height: asset.height,
  };

  return {
    ...base,
    ...(asset.fileName ? { fileName: asset.fileName } : {}),
    ...(asset.fileSize ? { fileSize: asset.fileSize } : {}),
    ...(asset.mimeType ? { mimeType: asset.mimeType } : {}),
  };
};

export function useImagePicker(): UseImagePickerReturn {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const pickFromGallery = useCallback(async (): Promise<PickedImage | null> => {
    setIsLoading(true);
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        return null;
      }
      const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 1 });
      if (result.canceled || result.assets.length === 0) {
        return null;
      }
      return toPickedImage(result.assets[0]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { pickFromGallery, isLoading };
}
