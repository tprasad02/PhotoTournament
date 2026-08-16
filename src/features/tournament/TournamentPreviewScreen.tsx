import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { PlaceholderPanel } from '../../components/PlaceholderPanel';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenScaffold } from '../../components/ScreenScaffold';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'TournamentPreview'>;

export function TournamentPreviewScreen({ navigation }: Props) {
  return (
    <ScreenScaffold
      eyebrow="TOURNAMENT PREVIEW"
      title="A shorter path to your favorites."
      description="This placeholder confirms the product flow without defining the grouping or tournament algorithm."
      showProgress
    >
      <PlaceholderPanel label="DEMO BREAKDOWN" detail="6 similar · 2 unique · 7 decisions" tone="lavender" />
      <PrimaryButton label="Choose Curation Goal" onPress={() => navigation.navigate('GoalSelection')} />
    </ScreenScaffold>
  );
}
