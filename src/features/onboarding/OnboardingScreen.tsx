import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { PixelGraphic } from '../../components/PixelGraphic';
import { PlaceholderPanel } from '../../components/PlaceholderPanel';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenScaffold } from '../../components/ScreenScaffold';
import { useAppState } from '../../hooks/useAppState';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

export function OnboardingScreen({ navigation }: Props) {
  const { completeOnboarding } = useAppState();

  const continueToHome = () => {
    completeOnboarding();
    navigation.replace('Home');
  };

  return (
    <ScreenScaffold
      eyebrow="CURATE YOUR MEMORIES"
      title="Every favorite earns its place."
      description="Turn a crowded camera roll into a handful of easy, side-by-side decisions."
    >
      <PixelGraphic name="camera" size={144} />
      <PlaceholderPanel
        label="PHOTO TOURNAMENT"
        detail="Your photos stay the hero. The tournament simply helps you choose."
        tone="lavender"
      />
      <PrimaryButton label="Enter Tournament" onPress={continueToHome} />
    </ScreenScaffold>
  );
}
