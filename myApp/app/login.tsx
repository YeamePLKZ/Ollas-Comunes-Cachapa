import { View, Text, TextInput, StyleSheet, AppState, Alert, Button, Platform } from 'react-native';
import { useState } from 'react';
import { supabase } from '../libreria/supabase'
import { Link } from 'expo-router';


//Estructura de la pagina
export default function LoginScreen() {
  //constantes
const [correo, setCorreo] = useState('');
const [contrasena, setContrasena] = useState('');
const [cargando, setCarga] = useState(false);

//supa base nos dio por defecto las funciones para el login(signInWithPasword), podemos validar esto en la documentacion auth de supa

async function IngresaConEmail() {
  setCarga(true)
  const { data: { session }, error } = await supabase.auth.signInWithPassword({
    email: correo,
    password: contrasena,
  })
  
  if (error) {
    if (Platform.OS === "web") {
      alert(`No pudo iniciar sesion debido a:${error.message}`)
    } else {
      Alert.alert(`No pudo iniciar sesion debido a:${error.message}`)
    }
  }
  setCarga(false)
}

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión</Text>
      <TextInput
        style={styles.input}
        placeholder="Usuario"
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
      <Link href="/registro" style={styles.link}> ¿No tienes cuenta? Regístrate</Link>
      <View>
        <Button title='Ingresa' disabled={cargando} onPress={() => IngresaConEmail()} />
      </View>
    </View>
  );
}

//Funcion de flecha para validar constantemente que el token de Login este activo
AppState.addEventListener('change', (state) => {
  if (state === 'active') {
    supabase.auth.startAutoRefresh()
  } else {
    supabase.auth.stopAutoRefresh()
  }
})


//Estilos(Repito: Busquen factores comunes entre los estilos, si podemos reutilizar algo mejo)

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { width: '100%', maxWidth: 400, borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 8 },
  link: { color: '#3F51B5', marginTop: 10, textAlign: 'center' }
});