import React, {useState} from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  const [contador, setContador] = useState(0);

  const incrementar = () => { setContador(contador + 1); }
  const decrementar = () => { setContador(contador - 1); }
  const reset = () => setContador(0)

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Contador</Text>
      
      <Text style={styles.numero}>{contador}</Text>

      <View style={styles.linhaDeBotoes}>
        <TouchableOpacity style={styles.botaoMenos} onPress={decrementar}>
          <Text style={styles.textoBotao}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoReset} onPress={reset}>
          <Text style={styles.textoBotao}>Reset</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoMais} onPress={incrementar}>
          <Text style={styles.textoBotao}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: "#333",
    marginBottom: 20,
  },
  numero: {
    fontSize: 80,
    fontWeight: 'bold',
    color: "#000000", 
    marginBottom: 40,
  },
  linhaDeBotoes: {
    flexDirection: 'row',
    gap: 20, 
  },
  botaoMais: {
    backgroundColor: "#00b40f",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
  },
  botaoMenos: {
    backgroundColor: "#c7210f",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
  },
  botaoReset: {
    backgroundColor: "#0f7dc7",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
  },
  textoBotao: {
    color: "#fff",
    fontSize: 30,
    fontWeight: 'bold',
  }
});