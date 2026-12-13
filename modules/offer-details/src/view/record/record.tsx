import { Text, View } from 'react-native';

import type { StoreAccountingRecordEntity } from '@library/domain';
import { Typography, useTheme } from '@library/kit';
import { formatNumeral } from '@utils/format';

import { createStyles } from './default.styles.ts';

interface RecordProps {
  readonly record: StoreAccountingRecordEntity;
}

export const Record = ({ record }: RecordProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.wrapper}>
      <Typography size="body-s" weight="medium">
        <Text style={styles.primary}>
          {record.clarifications
            .map((item) => item.value)
            .filter(Boolean)
            .join(' · ')}
        </Text>
      </Typography>
      <Typography size="caption-m" weight="regular">
        <Text style={styles.secondary}>Артикул: {record.article}</Text>
      </Typography>
      <Typography size="body-m" weight="semi-bold">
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
      <Typography size="body-s" weight="regular">
        <Text style={styles.secondary}>{record.inventory.available > 0 ? 'В наличии' : 'Нет в наличии'}</Text>
      </Typography>
    </View>
  );
};
