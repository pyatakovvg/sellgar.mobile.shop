import { Text, View } from 'react-native';

import { Typography, useTheme } from '@library/kit';
import { useLoaderData, Viewport } from '@sellgar/app/native';

import { StorefrontControllerInterface } from '../classes/controller/storefront/storefront-controller.interface.ts';
import { createStyles } from './default.styles.ts';
import { Offer } from './offer';

export const ModuleView = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const data = useLoaderData(StorefrontControllerInterface);

  return (
    <Viewport>
      <Viewport.Slot>
        <View style={styles.header}>
          <Typography size="h5" weight="semi-bold">
            <Text accessibilityRole="header" style={styles.title}>
              Витрина
            </Text>
          </Typography>
        </View>
      </Viewport.Slot>
      <Viewport.Collection>
        <Viewport.Collection.Empty>
          <View style={styles.empty}>
            <Typography size="body-m" weight="regular">
              <Text style={styles.secondary}>Товаров пока нет</Text>
            </Typography>
          </View>
        </Viewport.Collection.Empty>
        {data.items.map((offer) => (
          <Viewport.Collection.Item key={offer.uuid}>
            <Offer offer={offer} />
          </Viewport.Collection.Item>
        ))}
      </Viewport.Collection>
      <Viewport.Refreshable />
    </Viewport>
  );
};
