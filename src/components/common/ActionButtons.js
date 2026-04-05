import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';

const ActionButtons = ({ onSave, onClear, saving = false }) => {
  return (
    <View style={styles.buttonContainer}>
      <Button
        mode="contained"
        onPress={onSave}
        style={[styles.button, styles.saveButton]}
        contentStyle={styles.buttonContent}
        loading={saving}
        disabled={saving}
      >
        {saving ? 'Guardando...' : 'Guardar Muestra'}
      </Button>
      
      <Button
        mode="outlined"
        onPress={onClear}
        style={[styles.button, styles.clearButton]}
        contentStyle={styles.buttonContent}
        disabled={saving}
      >
        Limpiar Formulario
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    marginTop: 16,
    gap: 12,
  },
  button: {
    marginVertical: 4,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  saveButton: {
    backgroundColor: '#4CAF50',
  },
  clearButton: {
    borderColor: '#FF5722',
  },
});

export default ActionButtons;