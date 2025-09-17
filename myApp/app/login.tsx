import { useState } from 'react';
import { Button ,View, Text, TextInput, StyleSheet, Alert,Platform } from 'react-native';
import { supabase} from '../libreria/Supabase'
import { Link, router } from 'expo-router';

export default function LoginScreen() {
  const [usuario, setUsuario] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [loading, setLoading] = useState(false)

  //COMPARACIONES  

  async function iniciarSesion() {
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({
      email: usuario,
      password: contrasena,
    })
    if (error) {
      if (Platform.OS === "web") {
        alert(error.message)
      } else {
        Alert.alert(error.message)
      }
    } 
    router.push('/MapaInteractivo')
    setLoading(false)
  }



  //ESTRUCTURA DE LA PAGINA LOGIN
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión</Text>
      <TextInput
        style={styles.input}
        onChangeText={(text) => setUsuario(text)}
        value={usuario}
        placeholder="Usuario"
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        onChangeText={(text) => setContrasena(text)}
        value={contrasena}
      />
      <View style={styles.button}>
        <Button title="iniciar Sesion" disabled={loading} onPress={() => iniciarSesion()} />
      </View>

      <Link href="/registro" style={styles.link}>
        ¿No tienes cuenta? Regístrate
      </Link>
    </View>
  )
}

//ESTILOS

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#fff'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  input: {
    width: '100%',
    maxWidth: 400,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 8
  },
  link: {
    color: '#3F51B5',
    marginTop: 10,
    textAlign: 'center'
  },
  button:{
    width:'15%',
  }
});