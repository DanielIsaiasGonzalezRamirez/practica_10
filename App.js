import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';

export default function App() {
  const [contador, setContador] = useState(0);

  const [mensaje, setMensaje] = useState('');
  const [imagen, setImagen] = useState(require('./assets/images/animo_1.png'));

  useEffect(() => {
    switch (contador) {
      case 0:
        setMensaje('Deprimido');
        setImagen(require('./assets/images/animo_0.png'));
        break;
      case 1:
        setMensaje('Triston');
        setImagen(require('./assets/images/animo_1.png'));
        break;
      case 2:
        setMensaje('Triste');
        setImagen(require('./assets/images/animo_2.png'));
        break;
      case 3:
        setMensaje('Desanimado');
        setImagen(require('./assets/images/animo_3.png'));
        break;
      case 4:
        setMensaje('Sin ganas');
        setImagen(require('./assets/images/animo_4.png'));
        break;
      case 5:
        setMensaje('Serio');
        setImagen(require('./assets/images/animo_5.png'));
        break;
      case 6:
        setMensaje('Tranquilo');
        setImagen(require('./assets/images/animo_6.png'));
        break;
      case 7:
        setMensaje('Contento');
        setImagen(require('./assets/images/animo_7.png'));
        break;
      case 8:
        setMensaje('Muy feliz');
        setImagen(require('./assets/images/animo_8.png'));
        break;
      case 9:
        setMensaje('Super feliz');
        setImagen(require('./assets/images/animo_9.png'));
        break;
      case 10:
        setMensaje('Peligrosamente feliz');
        setImagen(require('./assets/images/animo_10.png'));
        break;
      default:
        setImagen(require('./assets/images/animo_5.png'));
        break;
    }
  }, [contador]); 

  const subirAnimo = () => {
    if (contador < 10) {
      setContador(contador + 1);
    }
  };

  const bajarAnimo = () => {
    if (contador > 0) {
      setContador(contador - 1);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Mi Estado de Animo</Text>

      <View style={styles.contenedorImagen}>
        <Image source={imagen} style={styles.imagen} />
      </View>

      <Text style={styles.mensaje}>{mensaje}</Text>
      
      <Text style={styles.contadorTexto}>Nivel: {contador}</Text>

      <View style={styles.botonesContainer}>
        <TouchableOpacity style={[styles.boton, styles.botonBajar]} onPress={bajarAnimo}>
          <Text style={styles.textoBoton}>Bajar animo</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.boton, styles.botonSubir]} onPress={subirAnimo}>
          <Text style={styles.textoBoton}>Subir animo</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
  },
  contenedorImagen: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  imagen: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
  mensaje: {
    fontSize: 22,
    fontWeight: '600',
    color: '#4a4a4a',
    textAlign: 'center',
    marginBottom: 10,
    height: 30, 
  },
  contadorTexto: {
    fontSize: 18,
    color: '#888',
    marginBottom: 40,
  },
  botonesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 10,
  },
  boton: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    width: '45%',
    alignItems: 'center',
  },
  botonBajar: {
    backgroundColor: '#e74c3c', 
  },
  botonSubir: {
    backgroundColor: '#2ecc71', 
  },
  textoBoton: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  }
});