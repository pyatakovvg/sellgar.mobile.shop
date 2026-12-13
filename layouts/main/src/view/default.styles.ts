import { StyleSheet } from 'react-native';

import type { TTheme } from '@library/kit';

export const createStyles = (theme: TTheme, insets: { top: number; bottom: number; left: number; right: number }) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      backgroundColor: theme.colors.background.surface.default,
    },
  });
