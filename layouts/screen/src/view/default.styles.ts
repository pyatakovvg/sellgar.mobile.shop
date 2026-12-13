import { StyleSheet } from 'react-native';

import type { TTheme } from '@library/kit';

export const createStyles = (theme: TTheme) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
      backgroundColor: theme.colors.background.surface.default,
    },
  });
