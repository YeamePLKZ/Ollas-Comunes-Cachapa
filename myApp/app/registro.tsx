import { Button, View, Text, TextInput, StyleSheet, Alert,Platform } from 'react-native';
import { useState } from 'react';
import { Link } from 'expo-router';
import { supabase } from '@/libreria/Supabase';

export default function RegistroScreen() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [loading, setLoading] = useState(false)

  async function registrarseConEmail() {

    setLoading(true)

    const {
      data: { session },
      error,
    } = await supabase.auth.signUp({
      email: correo,
      password: contrasena,
    })
        if (error) {
          if (Platform.OS === "web") {
            alert(error.message)
          } else {
            Alert.alert(error.message)
          }
        }
         if (!session) {
          if (Platform.OS === "web") {
            alert('Mira tu email para confirmar tu cuenta!')
          } else {
            Alert.alert('Mira tu email para confirmar tu cuenta!')
          }
        }
    setLoading(false)
  }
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
      <View style={styles.button}>
        <Button title="Registrarse" disabled={loading} onPress={() => registrarseConEmail()} />
      </View>
      <Link href="/login" style={styles.link}>¿Ya tienes cuenta? Inicia sesión</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20,alignSelf:'center'  },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 8 },
  link: { color: '#3F51B5', marginTop: 10, textAlign: 'center' },
  button: { width: '20%', alignSelf:'center' }
});