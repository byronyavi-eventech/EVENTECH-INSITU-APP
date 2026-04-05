import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';

const WelcomeHeader = () => {
  return (
    <Card style={styles.headerCard}>
      <Card.Content style={styles.headerContent}>
        <Title style={styles.welcomeTitle}>Bienvenido a INSITU</Title>
        <Paragraph style={styles.welcomeSubtitle}>
          Sistema de Gestión de Muestras de Laboratorio
        </Paragraph>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  headerCard: {
    marginBottom: 16,
    elevation: 4,
    backgroundColor: '#1976D2',
  },
  headerContent: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    color: '#E3F2FD',
    fontSize: 16,
    textAlign: 'center',
  },
});

export default WelcomeHeader;