import { View } from 'react-native';

import { useTheme } from '@library/kit';
import { type LayoutViewProps, useSafeAreaInsets } from '@sellgar/app/native';

import { createStyles } from './default.styles.ts';

export const LayoutView = ({ children }: LayoutViewProps) => {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = createStyles(theme, insets);

  return <View style={styles.wrapper}>{children}</View>;
};
