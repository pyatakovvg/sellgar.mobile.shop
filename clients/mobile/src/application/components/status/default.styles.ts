import { StyleSheet } from 'react-native';

import { scales, type TTheme } from '@library/kit';

export const createStyles = (theme: TTheme) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: scales[24],
      backgroundColor: theme.colors.background.surface.default,
    },
    title: {
      color: theme.colors.text.base.secondary,
    },
  });
