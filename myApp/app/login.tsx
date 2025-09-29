import { View, Text, TextInput, StyleSheet, AppState, Alert, Platform, StatusBar } from 'react-native';
import { useState } from 'react';
import { supabase } from '../libreria/supabase'
import { Link } from 'expo-router';
import CustomButton from '../components/CustomButton';
import { Feather } from '@expo/vector-icons';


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
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.title}>Iniciar Sesión</Text>
      </View>
      
      <View style={styles.formContainer}>
        <View style={styles.inputContainer}>
          <Feather name="user" size={22} color="#666" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Usuario"
            value={correo}
            onChangeText={setCorreo}
            autoCapitalize="none"
          />
        </View>
        
        <View style={styles.inputContainer}>
          <Feather name="lock" size={22} color="#666" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Contraseña"
            secureTextEntry
            value={contrasena}
            onChangeText={setContrasena}
          />
        </View>
        
        <CustomButton title="Ingresar" onPress={() => IngresaConEmail()} disabled={cargando} />
        
        <Link href="/registro" style={styles.link}>
          ¿No tienes cuenta? <Text style={styles.linkText}>Regístrate</Text>
        </Link>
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  header: {
    backgroundColor: '#FF8C00', // Naranja
    height: 250,
    borderBottomLeftRadius: 150,
    borderBottomRightRadius: 150,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 50,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    marginTop: -50,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginBottom: 20,
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    width: '100%',
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 55,
    fontSize: 16,
    color: '#333',
  },
  link: {
    marginTop: 20,
    fontSize: 16,
    color: '#666',
  },
  linkText: {
    color: '#FF8C00', // Naranja
    fontWeight: 'bold',
  },
});