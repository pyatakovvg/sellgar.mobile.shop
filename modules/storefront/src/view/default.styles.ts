import { StyleSheet } from 'react-native';

import { scales, type TTheme } from '@library/kit';

export const createStyles = (theme: TTheme) =>
  StyleSheet.create({
    header: {
      padding: scales[24],
      backgroundColor: theme.colors.background.surface.default,
    },
    title: {
      color: theme.colors.text.base.primary,
    },
    empty: {
      padding: scales[24],
    },
    secondary: {
      color: theme.colors.text.base.secondary,
    },
  });
