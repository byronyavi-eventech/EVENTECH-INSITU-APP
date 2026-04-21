import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Title, Divider, List } from 'react-native-paper';

const MenuOptionsCard = ({ menuOptions, onMenuNavigation }) => {
  return (
    <Card style={styles.menuCard}>
      <Card.Content>
        <Title style={styles.menuTitle}>Opciones del Sistema</Title>
        <Divider style={styles.divider} />
        
        {menuOptions.map((item, index) => (
          <View key={item.id}>
            <List.Item
              title={item.title}
              description={item.subtitle}
              left={props => <List.Icon {...props} icon={item.icon} color="#1976D2" />}
              right={props => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => onMenuNavigation(item)}
              style={styles.menuItem}
              titleStyle={styles.menuItemTitle}
              descriptionStyle={styles.menuItemDescription}
            />
            {index < menuOptions.length - 1 && <Divider />}
          </View>
        ))}
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  menuCard: {
    marginBottom: 16,
    elevation: 2,
  },
  menuTitle: {
    color: '#1976D2',
    fontSize: 18,
    fontWeight: 'bold',
  },
  divider: {
    marginVertical: 12,
  },
  menuItem: {
    paddingVertical: 12,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  menuItemDescription: {
    fontSize: 14,
    color: '#666',
  },
});

export default MenuOptionsCard;