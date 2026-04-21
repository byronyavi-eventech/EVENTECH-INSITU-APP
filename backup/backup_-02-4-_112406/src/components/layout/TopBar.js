import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Appbar, Avatar } from 'react-native-paper';

const TopBar = ({ onMenuPress, userName = 'Admin', showBackButton = false, onBackPress }) => {
  return (
    <Appbar.Header style={styles.header}>
      {showBackButton ? (
        <Appbar.BackAction onPress={onBackPress} iconColor="#FFFFFF" />
      ) : (
        <Appbar.Action 
          icon="menu" 
          onPress={onMenuPress}
          iconColor="#FFFFFF"
        />
      )}
      
      <Appbar.Content 
        title="INSITU" 
        titleStyle={styles.title}
      />
      
      <View style={styles.userSection}>
        <Avatar.Text 
          size={40} 
          label={userName.charAt(0).toUpperCase()} 
          style={styles.avatar}
          labelStyle={styles.avatarLabel}
        />
      </View>
    </Appbar.Header>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#1976D2',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  title: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 20,
  },
  userSection: {
    marginRight: 16,
  },
  avatar: {
    backgroundColor: '#8B0000', // Rojo oscuro como en la maqueta
  },
  avatarLabel: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default TopBar;