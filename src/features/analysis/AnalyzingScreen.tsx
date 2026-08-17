import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { PlaceholderPanel } from '../../components/PlaceholderPanel';
import { PixelGraphic } from '../../components/PixelGraphic';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenScaffold } from '../../components/ScreenScaffold';
import { useAppState } from '../../hooks/useAppState';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Analyzing'>;

export function AnalyzingScreen({ navigation }: Props) {
  const { selectedPhotoCount } = useAppState();

  return (
    <ScreenScaffold
      eyebrow="ORGANIZING MOMENTS"
      title="Photos become decisions."
      description="Future grouping will happen on device where possible. AI ranking and computer vision are out of scope for the time being."
    >
      <PixelGraphic name="photos" />
      <PlaceholderPanel
        label="ANALYSIS PREVIEW"
        detail={`${selectedPhotoCount || 24} PHOTOS → 7 DEMO DECISIONS`}
        tone="mint"
      />
      <PrimaryButton label="View Preview" onPress={() => navigation.navigate('TournamentPreview')} tone="mint" />
    </ScreenScaffold>
  );
}
