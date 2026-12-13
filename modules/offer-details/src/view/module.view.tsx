import { Text, View } from 'react-native';

import { Button, Typography, useTheme } from '@library/kit';
import { useLoaderData, useNavigate, Viewport } from '@sellgar/app/native';

import { OfferDetailsControllerInterface } from '../classes/controller/offer-details/offer-details-controller.interface.ts';
import { createStyles } from './default.styles.ts';
import { Record } from './record';
import { Summary } from './summary';

export const ModuleView = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const navigate = useNavigate();
  const { offer } = useLoaderData(OfferDetailsControllerInterface);

  return (
    <Viewport>
      <Viewport.Slot>
        <View style={styles.header}>
          <Button style="secondary" size="sm" onPress={() => navigate.back()}>
            Назад
          </Button>
          <Summary offer={offer} />
        </View>
      </Viewport.Slot>
      <Viewport.Collection>
        <Viewport.Collection.Empty>
          <View style={styles.empty}>
            <Typography size="body-s" weight="regular">
              <Text style={styles.secondary}>Нет доступных позиций</Text>
            </Typography>
          </View>
        </Viewport.Collection.Empty>
        {offer.records.map((record) => (
          <Viewport.Collection.Item key={record.uuid}>
            <Record record={record} />
          </Viewport.Collection.Item>
        ))}
      </Viewport.Collection>
      <Viewport.Refreshable />
    </Viewport>
  );
};
