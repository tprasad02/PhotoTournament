import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { colors } from '../constants/theme';

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
] as const;

const ROWS = 10;
const COLUMNS = 24;

export function DitheredBackdrop() {
  return (
    <View pointerEvents="none" style={styles.backdrop} accessibilityElementsHidden>
      <LinearGradient
        colors={[colors.lavender, colors.pink, colors.cream]}
        locations={[0, 0.55, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.grid}>
        {Array.from({ length: ROWS }, (_, row) => (
          <View key={`dither-row-${row}`} style={styles.row}>
            {Array.from({ length: COLUMNS }, (_, column) => {
              const fade = column / (COLUMNS - 1);
              const threshold = BAYER[row % 4][column % 4] / 16;
              return (
                <View
                  key={`dither-${row}-${column}`}
                  style={[styles.cell, { backgroundColor: fade > threshold ? colors.cream : 'transparent' }]}
                />
              );
            })}
          </View>
        ))}
      </View>
      <View style={styles.checkerRow}>
        {Array.from({ length: 18 }, (_, index) => (
          <View
            key={`checker-${index}`}
            style={[styles.checker, { backgroundColor: index % 2 ? colors.periwinkle : colors.cream }]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 210,
    overflow: 'hidden',
    opacity: 0.52,
  },
  grid: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  row: { flex: 1, flexDirection: 'row' },
  cell: { flex: 1 },
  checkerRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 10,
    flexDirection: 'row',
  },
  checker: { flex: 1 },
});
