import { Text, View } from 'react-native';

import type { StoreOfferEntity } from '@library/domain';
import { Button, Typography, useTheme } from '@library/kit';
import { OfferDetailsRoute } from '@library/route-tokens';
import { useNavigate } from '@sellgar/app/native';
import { formatNumeral } from '@utils/format';

import { createStyles } from './default.styles.ts';

interface OfferProps {
  readonly offer: StoreOfferEntity;
}

export const Offer = ({ offer }: OfferProps) => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.wrapper}>
      <Typography size="body-m" weight="semi-bold">
        <Text style={styles.primary}>{offer.product.name}</Text>
      </Typography>
      <Typography size="body-s" weight="regular">
        <Text style={styles.secondary}>{offer.variant.name}</Text>
      </Typography>
      {offer.records.map((record) => (
        <View key={record.uuid} style={styles.record}>
          <Typography size="caption-m" weight="regular">
            <Text style={styles.secondary}>
              {[record.article, ...record.clarifications.map((item) => item.value)].filter(Boolean).join(' · ')}
            </Text>
          </Typography>
          <Typography size="body-s" weight="medium">
            <Text style={styles.primary}>
              {record.currentPrice
                ? `${formatNumeral(record.currentPrice.value, {
                    thousandSeparator: ' ',
                    decimalSeparator: ',',
                    decimalScale: 2,
                    fixedDecimalScale: true,
                  })} ${record.currentPrice.currencyCode}`
                : 'Цена не указана'}
            </Text>
          </Typography>
        </View>
      ))}
      <Button
        style="secondary"
        size="sm"
        accessibilityLabel={`Открыть ${offer.product.name}, ${offer.variant.name}`}
        onPress={() => navigate.to(OfferDetailsRoute, { params: { uuid: offer.uuid } })}
      >
        Открыть товар
      </Button>
    </View>
  );
};
