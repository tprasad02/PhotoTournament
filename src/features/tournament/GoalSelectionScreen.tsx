import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { PlaceholderPanel } from '../../components/PlaceholderPanel';
import { PixelGraphic } from '../../components/PixelGraphic';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenScaffold } from '../../components/ScreenScaffold';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'GoalSelection'>;

export function GoalSelectionScreen({ navigation }: Props) {
  return (
    <ScreenScaffold
      eyebrow="CURATION GOAL"
      title="What are you looking for?"
      description="Overall Best is the simple default. Additional modes will be implemented later."
    >
      <PixelGraphic name="star" />
      <PlaceholderPanel label="SELECTED" detail="Overall Best" tone="peach" />
      <PrimaryButton label="Start Demo Battle" onPress={() => navigation.navigate('PhotoBattle')} tone="yellow" />
    </ScreenScaffold>
  );
}
