import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { PlaceholderPanel } from '../../components/PlaceholderPanel';
import { PixelGraphic } from '../../components/PixelGraphic';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenScaffold } from '../../components/ScreenScaffold';
import { useAppState } from '../../hooks/useAppState';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ReviewOthers'>;

export function ReviewOthersScreen({ navigation }: Props) {
  const { resetTournament } = useAppState();

  const returnHome = () => {
    resetTournament();
    navigation.popTo('Home');
  };

  return (
    <ScreenScaffold
      eyebrow="NOTHING IS DELETED"
      title="Review every other photo."
      description="The product requires a recoverable review step. Permanent deletion will always require explicit confirmation."
    >
      <PixelGraphic name="photos" />
      <PlaceholderPanel label="REVIEW PLACEHOLDER" detail="Restore any photo to keeper status before saving results." tone="blue" />
      <PrimaryButton label="Return Home" onPress={returnHome} tone="lavender" />
    </ScreenScaffold>
  );
}
