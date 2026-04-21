import React from 'react';
import { List } from 'react-native-paper';

export default function FormAccordion({ title, expanded, onPress, options, value, onSelect, style: customStyle = {}, titleStyle: customTitleStyle = {}, itemStyle: customItemStyle = {}, itemTitleStyle: customItemTitleStyle = {} }) {
  return (
    <List.Accordion
      title={value || title}
      expanded={expanded}
      onPress={onPress}
      titleStyle={{ color: value ? '#1976D2' : '#90A4AE', fontWeight: 'bold', ...customTitleStyle }}
      style={{
        backgroundColor: '#F5F8FE',
        borderRadius: 8,
        marginBottom: 2,
        borderWidth: 1,
        borderColor: '#E3EAFD',
        ...customStyle
      }}
      left={props => <List.Icon {...props} icon={expanded ? 'chevron-up' : 'chevron-down'} color="#1976D2" />}
    >
      {options.map(opt => (
        <List.Item
          key={opt}
          title={opt}
          onPress={() => onSelect(opt)}
          style={{ backgroundColor: '#E3EAFD', ...customItemStyle }}
          titleStyle={{ color: '#1A237E', fontWeight: '500', ...customItemTitleStyle }}
        />
      ))}
    </List.Accordion>
  );
}
