import { Text, View } from 'react-native';

import type { StoreOfferEntity } from '@library/domain';
import { Typography, useTheme } from '@library/kit';

import { createStyles } from './default.styles.ts';

interface SummaryProps {
  readonly offer: StoreOfferEntity;
}

export const Summary = ({ offer }: SummaryProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.wrapper}>
      <Typography size="h5" weight="semi-bold">
        <Text accessibilityRole="header" style={styles.primary}>
          {offer.product.name}
        </Text>
      </Typography>
      {offer.brand && (
        <Typography size="body-s" weight="regular">
          <Text style={styles.secondary}>{offer.brand.name}</Text>
        </Typography>
      )}
      <Typography size="body-m" weight="medium">
        <Text style={styles.primary}>{offer.variant.name}</Text>
      </Typography>
      {offer.product.description && (
        <Typography size="body-s" weight="regular">
          <Text style={styles.secondary}>{offer.product.description}</Text>
        </Typography>
      )}
      {offer.variant.description && (
        <Typography size="body-s" weight="regular">
          <Text style={styles.secondary}>{offer.variant.description}</Text>
        </Typography>
      )}
    </View>
  );
};
