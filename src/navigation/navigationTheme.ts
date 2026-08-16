import { DefaultTheme, type Theme } from '@react-navigation/native';

import { colors } from '../constants/theme';

export const navigationTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.plum,
    background: colors.cream,
    card: colors.cream,
    text: colors.plum,
    border: colors.cream,
    notification: colors.pink,
  },
};
