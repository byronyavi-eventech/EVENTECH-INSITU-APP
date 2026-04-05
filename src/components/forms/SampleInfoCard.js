import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button, Card, Title, Paragraph, RadioButton, Divider } from 'react-native-paper';
import { SAMPLE_TYPES } from '../../constants/sampleTypes';

const SampleInfoCard = ({ formData, handleInputChange, generateSampleId }) => {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <Title>Información de la Muestra</Title>
        <Divider style={styles.divider} />
        
        <View style={styles.row}>
          <TextInput
            label="ID de Muestra *"
            value={formData.sampleId}
            onChangeText={(text) => handleInputChange('sampleId', text)}
            mode="outlined"
            style={[styles.input, styles.flexGrow]}
          />
          <Button
            mode="contained"
            onPress={generateSampleId}
            style={styles.generateButton}
            compact
          >
            Generar
          </Button>
        </View>
        
        <View style={styles.pickerContainer}>
          <Paragraph>Tipo de Muestra:</Paragraph>
          <RadioButton.Group
            onValueChange={(value) => handleInputChange('sampleType', value)}
            value={formData.sampleType}
          >
            <View style={styles.radioColumn}>
              {SAMPLE_TYPES.map((type) => (
                <View key={type.value} style={styles.radioItem}>
                  <RadioButton value={type.value} />
                  <Paragraph>{type.label}</Paragraph>
                </View>
              ))}
            </View>
          </RadioButton.Group>
        </View>
        
        <View style={styles.row}>
          <TextInput
            label="Fecha de Recolección"
            value={formData.collectionDate}
            onChangeText={(text) => handleInputChange('collectionDate', text)}
            mode="outlined"
            style={[styles.input, styles.halfWidth]}
          />
          
          <TextInput
            label="Hora de Recolección"
            value={formData.collectionTime}
            onChangeText={(text) => handleInputChange('collectionTime', text)}
            mode="outlined"
            style={[styles.input, styles.halfWidth]}
          />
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
  flexGrow: {
    flex: 1,
  },
  generateButton: {
    marginBottom: 12,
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
});

export default SampleInfoCard;