import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { TextInput, Text } from 'react-native-paper';

export default function TimeField({ label, value, onPress }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.touchable}>
        <TextInput
          mode="outlined"
          value={value}
          editable={false}
          right={<TextInput.Icon icon="clock-outline" />}
          style={styles.input}
          pointerEvents="none"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#222',
  },
  touchable: {
    width: '100%',
  },
  input: {
    backgroundColor: '#fff',
  },
});
