import { StyleSheet } from 'react-native';

import { scales, type TTheme } from '@library/kit';

export const createStyles = (theme: TTheme) =>
  StyleSheet.create({
    wrapper: {
      gap: scales[8],
      padding: scales[24],
      backgroundColor: theme.colors.background.surface.default,
      borderBottomWidth: scales[1],
      borderBottomColor: theme.colors.border.base.divider,
    },
    record: {
      gap: scales[4],
    },
    primary: {
      color: theme.colors.text.base.primary,
    },
    secondary: {
      color: theme.colors.text.base.secondary,
    },
  });
