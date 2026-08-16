import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { PlaceholderPanel } from '../../components/PlaceholderPanel';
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
      description="Date ranges, albums, permission handling, and native photo selection plug into this boundary next week."
    >
      <PlaceholderPanel
        label="PHOTO LIBRARY PLACEHOLDER"
        detail="The native service is ready; this screen does not request access yet."
        tone="blue"
      />
      <PrimaryButton label="Use Demo Selection" onPress={continueToAnalysis} tone="lavender" />
    </ScreenScaffold>
  );
}
