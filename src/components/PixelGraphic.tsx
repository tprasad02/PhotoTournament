import { StyleSheet, Text, View } from 'react-native';

import { colors, fonts, radius, spacing } from '../constants/theme';

export type PixelGraphicName = 'camera' | 'trophy' | 'crown' | 'photos' | 'bracket' | 'star';

type PixelGraphicProps = {
  name: PixelGraphicName;
  size?: number;
};

const palette: Record<string, string> = {
  d: colors.plum,
  l: colors.lavender,
  p: colors.pink,
  y: colors.yellow,
  b: colors.blue,
  m: colors.mint,
  c: colors.cream,
  w: colors.white,
};

const patterns: Record<PixelGraphicName, string[]> = {
  camera: [
    '................',
    '....dddddd......',
    '...dppppppd.....',
    '..dddddddddddd..',
    '..dlllllllllld..',
    '..dlllldddllld..',
    '..dlldwwwwdlld..',
    '..dldwwwwwwdld..',
    '..dldwwddwwdld..',
    '..dldwwddwwdld..',
    '..dldwwwwwwdld..',
    '..dlldwwwwdlld..',
    '..dlllddddllld..',
    '..dlllllllllld..',
    '..dddddddddddd..',
    '................',
  ],
  trophy: [
    '................',
    '..ddd......ddd..',
    '..dyd......dyd..',
    '..dyyddddddyyyd.',
    '..dyyyyyyyyyyyd.',
    '...dyyyyyyyyd...',
    '....dyyyyyyd....',
    '.....dyyyyd.....',
    '......dyyd......',
    '......dyyd......',
    '......dyyd......',
    '.....dyyyyyd....',
    '....dyyyyyyyd...',
    '...dddddddddd...',
    '................',
    '................',
  ],
  crown: [
    '................',
    '..d..........d..',
    '..dy...dd...yd..',
    '..dyy.dyy.dyyyd.',
    '...dyydyyydyyd..',
    '...dyyyyyyyyyd..',
    '...dyyyyyyyyyd..',
    '...dyyyyyyyyyd..',
    '...ddddddddddd..',
    '...dpppppppppd..',
    '...ddddddddddd..',
    '................',
    '................',
    '................',
    '................',
    '................',
  ],
  photos: [
    '................',
    '.....ddddddddd..',
    '.....dbbbbbbbd..',
    '...ddddbbbbbbd..',
    '...dppddbbbbbd..',
    '.ddddddddbbbbd..',
    '.dmmmmmmddbbbd..',
    '.dmmmddmdddddd..',
    '.dmmddddmmmmmd..',
    '.dmddddddmmmmd..',
    '.dmmmmmmmmmmmd..',
    '.dmmmmmmmmmmmd..',
    '.ddddddddddddd..',
    '................',
    '................',
    '................',
  ],
  bracket: [
    '................',
    '.ddd........ddd.',
    '...d........d...',
    '...dddd..dddd...',
    '......d..d......',
    '......dddd......',
    '........d.......',
    '........d.......',
    '......dddd......',
    '......d..d......',
    '...dddd..dddd...',
    '...d........d...',
    '.ddd........ddd.',
    '................',
    '................',
    '................',
  ],
  star: [
    '................',
    '.......dd.......',
    '......dyyd......',
    '......dyyd......',
    '..ddddyyyydddd..',
    '...dyyyyyyyyd...',
    '....dyyyyyyd....',
    '.....dyyyyd.....',
    '....dyyyyyyd....',
    '...dyyyddyyyd...',
    '..dyyyd..dyyyd..',
    '..dddd....dddd..',
    '................',
    '................',
    '................',
    '................',
  ],
};

const labels: Record<PixelGraphicName, string> = {
  camera: 'CAMERA',
  trophy: 'TROPHY',
  crown: 'WINNER',
  photos: 'PHOTOS',
  bracket: 'BRACKET',
  star: 'FAVORITE',
};

const badgeTones: Record<PixelGraphicName, string> = {
  camera: colors.mint,
  trophy: colors.yellow,
  crown: colors.pink,
  photos: colors.blue,
  bracket: colors.lavender,
  star: colors.peach,
};

export function PixelGraphic({ name, size = 112 }: PixelGraphicProps) {
  const pattern = patterns[name];
  const columns = Math.max(...pattern.map((row) => row.length));
  const pixelSize = size / columns;

  return (
    <View
      style={[styles.frame, { backgroundColor: badgeTones[name] }]}
      accessibilityRole="image"
      accessibilityLabel={`Pixel ${labels[name].toLowerCase()} badge`}
    >
      <View style={styles.highlight} />
      <View style={{ width: size, height: pattern.length * pixelSize }}>
        {pattern.map((row, rowIndex) => (
          <View key={`${name}-row-${rowIndex}`} style={styles.row}>
            {row.padEnd(columns, '.').split('').map((token, columnIndex) => (
              <View
                key={`${name}-${rowIndex}-${columnIndex}`}
                style={{
                  width: pixelSize,
                  height: pixelSize,
                  backgroundColor: palette[token] ?? 'transparent',
                }}
              />
            ))}
          </View>
        ))}
      </View>
      <View style={styles.ribbon}>
        <Text style={styles.ribbonText}>{labels[name]}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 154,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
    borderWidth: 3,
    borderColor: colors.border,
    borderRadius: radius.sm,
    shadowColor: colors.periwinkle,
    shadowOffset: { width: 5, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 5,
  },
  highlight: {
    position: 'absolute',
    top: 5,
    left: 7,
    width: 20,
    height: 5,
    backgroundColor: colors.white,
    opacity: 0.65,
  },
  ribbon: {
    minWidth: 104,
    marginTop: spacing.xs,
    paddingVertical: 6,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.cream,
    borderWidth: 2,
    borderColor: colors.border,
  },
  ribbonText: {
    color: colors.plum,
    fontFamily: fonts.pixel,
    fontSize: 7,
    lineHeight: 12,
    textAlign: 'center',
  },
  row: { flexDirection: 'row' },
});
