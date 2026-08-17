import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { PlaceholderPanel } from '../../components/PlaceholderPanel';
import { PixelGraphic } from '../../components/PixelGraphic';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenScaffold } from '../../components/ScreenScaffold';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'TournamentResults'>;

export function TournamentResultsScreen({ navigation }: Props) {
  return (
    <ScreenScaffold
      eyebrow="TOURNAMENT COMPLETE"
      title="Your keepers are ready."
      description="The final experience will emphasize winning photos, simple stats, and safe save or favorite actions."
    >
      <PixelGraphic name="crown" />
      <PlaceholderPanel label="DEMO RESULTS" detail="24 photos → 6 keepers · 7 decisions" tone="mint" />
      <PrimaryButton label="Review Others" onPress={() => navigation.navigate('ReviewOthers')} tone="mint" />
    </ScreenScaffold>
  );
}
