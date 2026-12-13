import { StyleSheet } from 'react-native';

import { scales, type TTheme } from '@library/kit';

export const createStyles = (theme: TTheme) =>
  StyleSheet.create({
    wrapper: {
      gap: scales[8],
    },
    primary: {
      color: theme.colors.text.base.primary,
    },
    secondary: {
      color: theme.colors.text.base.secondary,
    },
  });
