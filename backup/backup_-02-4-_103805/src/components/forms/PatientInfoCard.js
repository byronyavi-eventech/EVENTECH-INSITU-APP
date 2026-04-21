import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Card, Title, Divider, RadioButton, Paragraph } from 'react-native-paper';

const PatientInfoCard = ({ formData, handleInputChange }) => {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <Title>Información del Paciente</Title>
        <Divider style={styles.divider} />
        
        <TextInput
          label="ID del Paciente"
          value={formData.patientId}
          onChangeText={(text) => handleInputChange('patientId', text)}
          mode="outlined"
          style={styles.input}
        />
        
        <TextInput
          label="Nombre del Paciente *"
          value={formData.patientName}
          onChangeText={(text) => handleInputChange('patientName', text)}
          mode="outlined"
          style={styles.input}
        />
        
        <View style={styles.row}>
          <TextInput
            label="Edad"
            value={formData.patientAge}
            onChangeText={(text) => handleInputChange('patientAge', text)}
            mode="outlined"
            style={[styles.input, styles.halfWidth]}
            keyboardType="numeric"
          />
          
          <View style={styles.genderContainer}>
            <Paragraph>Género:</Paragraph>
            <RadioButton.Group
              onValueChange={(value) => handleInputChange('patientGender', value)}
              value={formData.patientGender}
            >
              <View style={styles.radioRow}>
                <View style={styles.radioItem}>
                  <RadioButton value="M" />
                  <Paragraph>M</Paragraph>
                </View>
                <View style={styles.radioItem}>
                  <RadioButton value="F" />
                  <Paragraph>F</Paragraph>
                </View>
              </View>
            </RadioButton.Group>
          </View>
        </View>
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
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  halfWidth: {
    flex: 1,
  },
  genderContainer: {
    flex: 1,
    marginLeft: 8,
  },
  radioRow: {
    flexDirection: 'row',
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
    marginBottom: 4,
  },
});

export default PatientInfoCard;