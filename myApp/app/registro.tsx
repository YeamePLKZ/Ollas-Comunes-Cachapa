import { View, Text, TextInput, StyleSheet, Alert, Button, Platform } from 'react-native';
import { useState } from 'react';
import { supabase } from '../libreria/supabase';
import { Link } from 'expo-router';
import CustomButton from '../components/CustomButton';
import { Feather } from '@expo/vector-icons';


//estructura de la pagina
export default function RegistroScreen() {
  //constantes
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [cargando, setCarga] = useState(false);

  //consumo de api con la funcion por defecto de supa
  async function RegistrateConEmail() {
    setCarga(true);
    const {
      data: { session },
      error,
    } = await supabase.auth.signUp({
      email: correo,
      password: contrasena,
      options: {
        emailRedirectTo: '/Bienvenido'
      }
    })

    if (error) {
      if (Platform.OS === "web") {
        alert(`no se pudo iniciar secion ${error.message}`)
      } else {
        Alert.alert(error.message)
      }
    }

    //Verificacion porcorreo correo
    if (!session && Platform.OS === "web") {
      alert('Mira tu correo y verificate entrando al link!')
    } else {
      Alert.alert('Mira tu correo y verificate entrando al link!')
    }
    setCarga(false);
  }

  const handleRegistro = () => {
    Alert.alert('Registro exitoso', `Bienvenido, ${nombre}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registro</Text>
      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />
      <TextInput
        style={styles.input}
        placeholder="Correo"
        value={correo}
        onChangeText={setCorreo}
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={contrasena}
        onChangeText={setContrasena}
      />
      <View>
        <Button title="Ingresa" disabled={cargando} onPress={() => RegistrateConEmail()} />
      </View>
      <Link href="/login" style={styles.link}>¿Ya tienes cuenta? Inicia sesión</Link>
    </View>
  );
}



//estilos. (Tenemos que cambiar esto a un archivo css main si es posible para no tener codigo duplicado)
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, alignSelf: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 8 },
  link: { color: '#3F51B5', marginTop: 10, textAlign: 'center' },
});
