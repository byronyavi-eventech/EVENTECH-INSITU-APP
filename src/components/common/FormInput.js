import React from 'react';
import { TextInput } from 'react-native-paper';

export default function FormInput({ label, value, onChangeText, ...props }) {
  return (
    <TextInput
      mode="outlined"
      label={label}
      value={value}
      onChangeText={onChangeText}
      style={{ backgroundColor: '#fff', marginBottom: 8 }}
      theme={{ colors: { primary: '#1976D2', placeholder: '#90A4AE', text: '#1A237E' } }}
      {...props}
    />
  );
}
