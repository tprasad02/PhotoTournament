import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { PlaceholderPanel } from '../../components/PlaceholderPanel';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenScaffold } from '../../components/ScreenScaffold';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'GoalSelection'>;

export function GoalSelectionScreen({ navigation }: Props) {
  return (
    <ScreenScaffold
      eyebrow="CURATION GOAL"
      title="What are you looking for?"
      description="Overall Best is the simple default. Additional modes are product decisions for a later milestone."
    >
      <PlaceholderPanel label="SELECTED" detail="Overall Best" tone="peach" />
      <PrimaryButton label="Start Demo Battle" onPress={() => navigation.navigate('PhotoBattle')} tone="yellow" />
    </ScreenScaffold>
  );
}
