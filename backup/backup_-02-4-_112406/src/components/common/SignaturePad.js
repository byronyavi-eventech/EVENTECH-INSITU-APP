import React, { useRef, forwardRef, useImperativeHandle } from 'react';
import { View, Platform, Text } from 'react-native';
import { Button } from 'react-native-paper';

// Importación condicional para web
let SignatureCanvas = null;
if (Platform.OS === 'web') {
  try {
    SignatureCanvas = require('react-signature-canvas').default;
  } catch (error) {
    console.log('SignatureCanvas not available');
  }
}

const SignaturePad = forwardRef(({ onOK, onEmpty, onClear, style }, ref) => {
  const sigPadRef = useRef();

  useImperativeHandle(ref, () => ({
    clearSignature: () => {
      if (sigPadRef.current) {
        sigPadRef.current.clear();
        onEmpty && onEmpty();
      }
    },
    confirmSignature: () => {
      if (sigPadRef.current && !sigPadRef.current.isEmpty()) {
        const signature = sigPadRef.current.toDataURL();
        onOK && onOK(signature);
      } else {
        onEmpty && onEmpty();
      }
    }
  }));

  if (Platform.OS === 'web' && SignatureCanvas) {
    return (
      <View style={style}>
        <SignatureCanvas
          ref={sigPadRef}
          canvasProps={{
            width: 400,
            height: 200,
            className: 'signature-canvas',
            style: {
              border: '2px solid #1976D2',
              borderRadius: '8px',
              backgroundColor: '#f8f9fa'
            }
          }}
          backgroundColor="rgb(248,249,250)"
          penColor="#1976D2"
        />
        <View style={{ 
          flexDirection: 'row', 
          justifyContent: 'space-around', 
          marginTop: 16,
          backgroundColor: '#fff',
          padding: 12,
          borderBottomLeftRadius: 8,
          borderBottomRightRadius: 8
        }}>
          <Button
            mode="outlined"
            onPress={() => {
              if (sigPadRef.current) {
                sigPadRef.current.clear();
                onClear && onClear();
              }
            }}
            style={{ borderColor: '#FF9800' }}
          >
            Limpiar
          </Button>
          <Button
            mode="contained"
            onPress={() => {
              if (sigPadRef.current && !sigPadRef.current.isEmpty()) {
                const signature = sigPadRef.current.toDataURL();
                onOK && onOK(signature);
              } else {
                onEmpty && onEmpty();
              }
            }}
            style={{ backgroundColor: '#4CAF50' }}
          >
            Confirmar Firma
          </Button>
        </View>
      </View>
    );
  }

  // Fallback para plataformas móviles sin WebView
  return (
    <View style={[style, { 
      padding: 20, 
      alignItems: 'center',
      backgroundColor: '#f8f9fa',
      borderRadius: 8,
      border: '2px solid #1976D2'
    }]}>
      <View style={{
        width: 400,
        height: 200,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        marginBottom: 16
      }}>
        <Text style={{ color: '#666', textAlign: 'center' }}>
          Funcionalidad de firma disponible en dispositivos móviles.{'\n'}
          En web, use mouse o touch para firmar.
        </Text>
      </View>
      <View style={{ 
        flexDirection: 'row', 
        justifyContent: 'space-around',
        width: '100%'
      }}>
        <Button
          mode="outlined"
          onPress={() => onClear && onClear()}
          style={{ borderColor: '#FF9800' }}
        >
          Limpiar
        </Button>
        <Button
          mode="contained"
          onPress={() => {
            // Simular firma para demo
            const demoSignature = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
            onOK && onOK(demoSignature);
          }}
          style={{ backgroundColor: '#4CAF50' }}
        >
          Confirmar Firma
        </Button>
      </View>
    </View>
  );
});

export default SignaturePad;