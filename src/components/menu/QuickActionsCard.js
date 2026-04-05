import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Title, Divider, Button } from 'react-native-paper';

const QuickActionsCard = ({ quickActions, onExecuteAction }) => {
  return (
    <Card style={styles.quickActionsCard}>
      <Card.Content>
        <Title style={styles.quickActionsTitle}>Acciones Rápidas</Title>
        <Divider style={styles.divider} />
        
        <View style={styles.quickButtonsContainer}>
          {quickActions.map((action) => (
            <Button
              key={action.id}
              mode={action.type === 'primary' ? 'contained' : 'outlined'}
              icon={action.icon}
              onPress={() => onExecuteAction(action.action)}
              style={[
                styles.quickButton, 
                action.type === 'primary' ? styles.primaryButton : styles.secondaryButton
              ]}
              contentStyle={styles.buttonContent}
            >
              {action.title}
            </Button>
          ))}
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  quickActionsCard: {
    marginBottom: 16,
    elevation: 2,
  },
  quickActionsTitle: {
    color: '#1976D2',
    fontSize: 18,
    fontWeight: 'bold',
  },
  divider: {
    marginVertical: 12,
  },
  quickButtonsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  quickButton: {
    flex: 1,
    borderRadius: 8,
  },
  primaryButton: {
    backgroundColor: '#4CAF50',
  },
  secondaryButton: {
    borderColor: '#1976D2',
  },
  buttonContent: {
    paddingVertical: 8,
  },
});

export default QuickActionsCard;