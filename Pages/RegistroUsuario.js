import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';
import React, { useState } from 'react';
import { database } from '../config/firebase';


export default function RegistroUsuario({ navigation, route}) {
  const { usuario } = route.params || '';
  const [id, setId]= useState(usuario?.id || '');
  

  const [nome, setNome]= useState(usuario?.nome || '');
  const [cpf, setCpf]= useState(usuario?.cpf || '');
  const [email, setEmail]= useState(usuario?.email || '');
  const [celular1, setCelular1]= useState(usuario?.celular1 || '');
  const [celular2, setCelular2]= useState(usuario?.celular2 || '');
  const [genero, setGenero  ]= useState(usuario?.genero || '');
  const [dataNasc, setDataNasc]= useState(usuario?.dataNasc || '');
  const [senha, setSenha]= useState(usuario?.senha || '');
  
  async function registrar() {

    try {
      if (nome == '' || nome == undefined) {
        throw 'Digite um nome!';
      }

      if (cpf == '' || cpf == undefined) {
        throw 'Digite um CPF!';
      }

       if (email == '' || email == undefined) {
        throw 'Digite um E-mail!';
      }

      if (celular1 == '' || celular1 == undefined) {
        throw 'Digite um numero de celular!';
      }

       if (genero == '' || genero == undefined) {
        throw 'Digite uma cor';
      }

      if (dataNasc == '' || dataNasc == undefined) {
        throw 'Digite sua data de nascimento!';
      }

       if (senha == '' || senha == undefined) {
        throw 'Crie uma senha!';
      }

      let dataForm = {nome, cpf, email, celular1, celular2, genero, senha};

      if (id) {

        await database
          .ref('usuario/' + id)
          .update(dataForm)
          .then((snapshot) => {
            console.log('Registro editado com sucesso!' + snapshot.key);
          })
          .catch((error) => {
            console.log(error);
          });

      } else {

        await database
          .ref('usuario')
          .push(dataForm)
          .then((snapshot) => {
            console.log('Registro salvo com sucesso!' + snapshot.key);
          })
          .catch((error) => {
            console.log(error);
          });
      }

      navigation.navigate('Home', { userName: nome });
    } catch (error) {
      console.log(error);
    }
  }
  return (

    <ScrollView>
     
      <ScrollView style={styles.container2}>

        <Text style={{ marginTop: 10, fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>Nome completo</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu nome completo"
          placeholderTextColor="#D9D9D9"
          value={nome}
          onChangeText={setNome}
        />
      
        <Text style={{ fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>CPF</Text>
        <TextInput
          style={styles.input}
          placeholder="000.000.000-00"
          placeholderTextColor="#D9D9D9"
          value={cpf}
          onChangeText={setCpf}
        />

        <Text style={{  fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>E-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu e-mail"
          placeholderTextColor="#D9D9D9"
          value={email}
          onChangeText={setEmail}
        />
      
      <View style={styles.row}>

        <View >
          <Text style={{ fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>DDD + Celular</Text>
          <TextInput
            style={styles.inputCelular}
            placeholder="(00) 90000-0000"
            placeholderTextColor="#D9D9D9"
            value={celular1}
            onChangeText={setCelular1}
          />
        </View>
        
        <View>
          <Text style={{ fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>DDD + Celular</Text>
          <TextInput
            style={styles.inputCelular}
            placeholder="(00) 90000-0000"
            placeholderTextColor="#D9D9D9"
            value={celular2}
            onChangeText={setCelular2}
          />
        </View>

      </View>

        <Text style={{  fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>Gênero</Text>
        <TextInput
          style={styles.input} 
          placeholder="Digite seu gênero"
          placeholderTextColor="#D9D9D9"
          value={genero}
          onChangeText={setGenero}
        />

        <Text style={{  fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>Date de nascimento</Text>
        <TextInput
          style={styles.input}
          placeholder="dd/mm/aaaa"
          placeholderTextColor="#D9D9D9"
          value={dataNasc}
          onChangeText={setDataNasc}
        />

        <Text style={{  fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite a sua senha"
          placeholderTextColor="#D9D9D9"
          value={senha}
          onChangeText={setSenha}
        />

        <Text style={{  fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>Confirmar senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Confirme a sua senha"
          placeholderTextColor="#D9D9D9"
        />

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('CadastroDePets')}>
          <Text style={styles.buttonText}>Cadastrar Pet</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={registrar}>
          <Text style={styles.buttonText}>Registrar-se</Text>
        </TouchableOpacity>

      </ScrollView>

    </ScrollView>

  );
}

const styles = StyleSheet.create({

  container2: {
    backgroundColor: '#fff', 
    padding: 25,
  },

  row: {
    flexDirection: 'row', 
    width: '100%',
    justifyContent: 'space-between',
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

  inputCelular: {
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
