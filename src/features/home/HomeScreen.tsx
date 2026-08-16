import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { PlaceholderPanel } from '../../components/PlaceholderPanel';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenScaffold } from '../../components/ScreenScaffold';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  return (
    <ScreenScaffold
      eyebrow="WELCOME BACK"
      title="Ready for your next keeper?"
      description="Start with a manageable set from one trip, day, album, or moment."
    >
      <PlaceholderPanel
        label="NEW TOURNAMENT"
        detail="Choose a focused group of photos to compare."
        tone="peach"
      />
      <PrimaryButton label="Start a Tournament" onPress={() => navigation.navigate('ChoosePhotos')} />
    </ScreenScaffold>
  );
}
