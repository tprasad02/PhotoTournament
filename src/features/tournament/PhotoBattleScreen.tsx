import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenScaffold } from '../../components/ScreenScaffold';
import { colors, radius, spacing } from '../../constants/theme';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'PhotoBattle'>;

export function PhotoBattleScreen({ navigation }: Props) {
  return (
    <ScreenScaffold
      eyebrow="BATTLE 01 / 07"
      title="Choose the memory that advances."
      description="Photo interaction is deliberately non-functional in this Week 1 route placeholder."
      showProgress
    >
      <View style={styles.battleRow}>
        <View style={[styles.photo, styles.leftPhoto]}><Text style={styles.photoLabel}>PHOTO A</Text></View>
        <View style={styles.vsBadge}><Text style={styles.vsText}>VS</Text></View>
        <View style={[styles.photo, styles.rightPhoto]}><Text style={styles.photoLabel}>PHOTO B</Text></View>
      </View>
      <PrimaryButton label="Finish Demo Battle" onPress={() => navigation.navigate('TournamentResults')} />
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  battleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  photo: {
    flex: 1,
    aspectRatio: 0.78,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftPhoto: { backgroundColor: colors.blue },
  rightPhoto: { backgroundColor: colors.mint },
  photoLabel: { color: colors.plum, fontWeight: '900', fontSize: 12, letterSpacing: 1.2 },
  vsBadge: {
    zIndex: 1,
    marginHorizontal: -spacing.md,
    backgroundColor: colors.pink,
    borderWidth: 2,
    borderColor: colors.border,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    transform: [{ rotate: '-3deg' }],
  },
  vsText: { color: colors.plum, fontWeight: '900', fontSize: 15 },
});
