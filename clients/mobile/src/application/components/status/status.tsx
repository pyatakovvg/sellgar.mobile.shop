import { Text, View } from 'react-native';

import { Typography, useTheme } from '@library/kit';

import { createStyles } from './default.styles.ts';

interface StatusProps {
  readonly title: string;
}

export const Status = ({ title }: StatusProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.wrapper}>
      <Typography size="body-m" weight="medium">
        <Text style={styles.title}>{title}</Text>
      </Typography>
    </View>
  );
};
