import { View } from 'react-native';

import { useTheme } from '@library/kit';
import { type LayoutViewProps } from '@sellgar/app/native';

import { createStyles } from './default.styles.ts';

export const LayoutView = ({ children }: LayoutViewProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return <View style={styles.wrapper}>{children}</View>;
};
