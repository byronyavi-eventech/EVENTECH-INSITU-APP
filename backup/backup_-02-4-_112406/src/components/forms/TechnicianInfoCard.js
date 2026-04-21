import React from 'react';
import { StyleSheet } from 'react-native';
import { TextInput, Card, Title, Divider } from 'react-native-paper';

const TechnicianInfoCard = ({ formData, handleInputChange }) => {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <Title>Información del Técnico</Title>
        <Divider style={styles.divider} />
        
        <TextInput
          label="Nombre del Técnico *"
          value={formData.technicianName}
          onChangeText={(text) => handleInputChange('technicianName', text)}
          mode="outlined"
          style={styles.input}
        />
        
        <TextInput
          label="ID del Técnico"
          value={formData.technicianId}
          onChangeText={(text) => handleInputChange('technicianId', text)}
          mode="outlined"
          style={styles.input}
        />
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  input: {
    marginBottom: 12,
  },
  divider: {
    marginBottom: 16,
  },
});

export default TechnicianInfoCard;