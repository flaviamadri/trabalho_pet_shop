import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import React, { useState } from 'react';
import { database } from '../config/firebase';

export default function LoginUsuario({ navigation }) {

  const [email, setEmail]= useState('');
  const [senha, setSenha]= useState('');
  const [error, setError] = useState('');

  const validarLogin = async () => {

    try {
    
      if (email === '' || senha === '') {
        setError('Por favor, preencha todos os campos.');
        return;
      }

      const usuarioRef = database.ref('usuario');
      const snapshot = await usuarioRef.orderByChild('email').equalTo(email).once('value');

      if (snapshot.exists()) {
       
        snapshot.forEach((childSnapshot) => {
          const usuario = childSnapshot.val();
          if (usuario.senha === senha) {
           
            navigation.navigate('Home', { userName: usuario.nome });
          } else {
         
            setError('Senha incorreta.');
          }
        });
      } else {
       
        setError('E-mail não cadastrado.');
      }
    } catch (err) {
      console.error(err);
      setError('Ocorreu um erro ao tentar fazer login.');
    }
  };

  return (

    <View style={styles.TelaPrincipal}>

      <View style={styles.container}>
        <Image 
          source={require('../Images/Logo.png')} 
          style={styles.imagem} 
        />
      </View>

      <View style={styles.container2}>

        <Text style={{ marginTop: 40, fontSize: 18, marginBottom: 8, fontWeight: 'bold' }}>E-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu e-mail"
          placeholderTextColor="#D9D9D9"
          value={email}
          onChangeText={setEmail}
        />
      
        <Text style={{ fontSize: 18, marginBottom: 8, fontWeight: 'bold' }}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          placeholderTextColor="#D9D9D9"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        <Text style={styles.textSenha}>Esqueci minha senha</Text>
        
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <TouchableOpacity style={styles.button} onPress={validarLogin}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('RegistroUsuario')}>
          <Text style={styles.textRegistro}>Registrar-se</Text> 
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  TelaPrincipal: {
    flex: 1,
    backgroundColor: '#0047AB', 
  },

  container: {
    height: '43%',
    backgroundColor: '#0047AB', 
    alignItems: 'center',
  },

  imagem: {
    position: 'absolute',
    top: -30, 
  },

  container2: {
    flex: 1,
    backgroundColor: '#fff', 
    padding: 25,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },

  textSenha: {
    color: '#0047AB', 
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'right',
    marginBottom: 8,
    marginTop: 8,
  },

  textRegistro: {
    color: '#0047AB', 
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    marginTop: 50,

  },

  input: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 3,
    borderColor: '#D9D9D9', 
  },

  button: {
    backgroundColor: '#0047AB', 
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 15,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
