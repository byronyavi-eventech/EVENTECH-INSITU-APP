import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Card, Title, Paragraph, RadioButton, Checkbox, Divider } from 'react-native-paper';
import { SAMPLE_STATUS, SPECIAL_CONDITIONS } from '../../constants/sampleTypes';

const StatusAndConditionsCard = ({ formData, handleInputChange }) => {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <Title>Estado y Condiciones Especiales</Title>
        <Divider style={styles.divider} />
        
        <View style={styles.pickerContainer}>
          <Paragraph>Estado de la Muestra:</Paragraph>
          <RadioButton.Group
            onValueChange={(value) => handleInputChange('sampleStatus', value)}
            value={formData.sampleStatus}
          >
            <View style={styles.radioColumn}>
              {SAMPLE_STATUS.map((status) => (
                <View key={status.value} style={styles.radioItem}>
                  <RadioButton value={status.value} />
                  <Paragraph>{status.label}</Paragraph>
                </View>
              ))}
            </View>
          </RadioButton.Group>
        </View>
        
        <View style={styles.checkboxContainer}>
          <View style={styles.checkboxItem}>
            <Checkbox
              status={formData[SPECIAL_CONDITIONS.FASTING_REQUIRED] ? 'checked' : 'unchecked'}
              onPress={() => handleInputChange(
                SPECIAL_CONDITIONS.FASTING_REQUIRED, 
                !formData[SPECIAL_CONDITIONS.FASTING_REQUIRED]
              )}
            />
            <Paragraph>Ayuno Requerido</Paragraph>
          </View>
          
          <View style={styles.checkboxItem}>
            <Checkbox
              status={formData[SPECIAL_CONDITIONS.URGENT_PROCESSING] ? 'checked' : 'unchecked'}
              onPress={() => handleInputChange(
                SPECIAL_CONDITIONS.URGENT_PROCESSING, 
                !formData[SPECIAL_CONDITIONS.URGENT_PROCESSING]
              )}
            />
            <Paragraph>Procesamiento Urgente</Paragraph>
          </View>
          
          <View style={styles.checkboxItem}>
            <Checkbox
              status={formData[SPECIAL_CONDITIONS.TEMPERATURE_CONTROLLED] ? 'checked' : 'unchecked'}
              onPress={() => handleInputChange(
                SPECIAL_CONDITIONS.TEMPERATURE_CONTROLLED, 
                !formData[SPECIAL_CONDITIONS.TEMPERATURE_CONTROLLED]
              )}
            />
            <Paragraph>Control de Temperatura</Paragraph>
          </View>
        </View>
        
        <TextInput
          label="Observaciones"
          value={formData.observations}
          onChangeText={(text) => handleInputChange('observations', text)}
          mode="outlined"
          multiline
          numberOfLines={3}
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
  pickerContainer: {
    marginBottom: 16,
  },
  radioColumn: {
    flexDirection: 'column',
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
    marginBottom: 4,
  },
  checkboxContainer: {
    marginBottom: 16,
  },
  checkboxItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
});

export default StatusAndConditionsCard;