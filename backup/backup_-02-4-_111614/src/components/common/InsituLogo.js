import React from 'react';
import Svg, { Circle, Rect, Text, G } from 'react-native-svg';

const InsituLogo = ({ width = 120, height = 60 }) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 500 200">
      {/* Círculo gris superior izquierdo */}
      <Circle cx="80" cy="40" r="15" fill="#9CA3AF"/>
      
      {/* Rectángulos amarillos superior derecha */}
      <Rect x="300" y="30" width="25" height="12" fill="#FFC107"/>
      <Rect x="335" y="30" width="25" height="12" fill="#FFC107"/>
      <Rect x="370" y="30" width="25" height="12" fill="#FFC107"/>
      
      {/* Texto principal INSITU */}
      <G>
        {/* IN en rojo */}
        <Text 
          x="80" 
          y="120" 
          fontFamily="Arial, sans-serif" 
          fontSize="72" 
          fontWeight="900" 
          fill="#E53E3E"
        >
          IN
        </Text>
        
        {/* S en amarillo */}
        <Text 
          x="180" 
          y="120" 
          fontFamily="Arial, sans-serif" 
          fontSize="72" 
          fontWeight="900" 
          fill="#FFC107"
        >
          S
        </Text>
        
        {/* ITU en rojo */}
        <Text 
          x="230" 
          y="120" 
          fontFamily="Arial, sans-serif" 
          fontSize="72" 
          fontWeight="900" 
          fill="#E53E3E"
        >
          ITU
        </Text>
      </G>
      
      {/* LABORATORIO en amarillo */}
      <Text 
        x="80" 
        y="150" 
        fontFamily="Arial, sans-serif" 
        fontSize="20" 
        fontWeight="600" 
        fill="#FFC107" 
        letterSpacing="4"
      >
        LABORATORIO
      </Text>
      
      {/* ...es ver calidad en rojo */}
      <Text 
        x="300" 
        y="170" 
        fontFamily="Arial, sans-serif" 
        fontSize="16" 
        fontWeight="500" 
        fill="#E53E3E"
      >
        ...es ver calidad
      </Text>
    </Svg>
  );
};

export default InsituLogo;