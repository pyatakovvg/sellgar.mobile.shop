import { StyleSheet } from 'react-native';

import { scales, type TTheme } from '@library/kit';

export const createStyles = (theme: TTheme) =>
  StyleSheet.create({
    wrapper: {
      padding: scales[24],
      gap: scales[8],
      backgroundColor: theme.colors.background.surface.default,
      borderTopWidth: scales[1],
      borderTopColor: theme.colors.border.base.divider,
    },
    primary: {
      color: theme.colors.text.base.primary,
    },
    secondary: {
      color: theme.colors.text.base.secondary,
    },
  });
