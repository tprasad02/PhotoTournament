import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '../constants/theme';

type PixelProgressProps = {
  active?: number;
  total?: number;
};

export function PixelProgress({ active = 4, total = 7 }: PixelProgressProps) {
  return (
    <View style={styles.row} accessibilityLabel={`${active} of ${total} steps`}>
      {Array.from({ length: total }, (_, index) => (
        <Text key={index} style={[styles.node, index < active ? styles.active : styles.inactive]}>
          {index < active ? '■' : '□'}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.xs },
  node: { fontSize: 14, lineHeight: 18 },
  active: { color: colors.plum },
  inactive: { color: colors.lavender },
});
