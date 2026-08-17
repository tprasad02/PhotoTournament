import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { PlaceholderPanel } from '../../components/PlaceholderPanel';
import { PixelGraphic } from '../../components/PixelGraphic';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenScaffold } from '../../components/ScreenScaffold';
import { useAppState } from '../../hooks/useAppState';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ChoosePhotos'>;

export function ChoosePhotosScreen({ navigation }: Props) {
  const { setSelectedPhotoCount } = useAppState();

  const continueToAnalysis = () => {
    // Placeholder state only
    setSelectedPhotoCount(24);
    navigation.navigate('Analyzing');
  };

  return (
    <ScreenScaffold
      eyebrow="STEP 1 · PHOTO ACCESS"
      title="Choose one moment."
      description="Photos come from Apple Photos on iOS or your Android media library after you choose to grant access."
    >
      <PixelGraphic name="photos" />
      <PlaceholderPanel
        label="PHOTO LIBRARY PLACEHOLDER"
        detail="The native photo service is ready. Access is requested only after a user action."
        tone="blue"
      />
      <PrimaryButton label="Use Demo Selection" onPress={continueToAnalysis} tone="lavender" />
    </ScreenScaffold>
  );
}
