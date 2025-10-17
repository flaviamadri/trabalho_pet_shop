import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, TextInput } from 'react-native';
import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function BanhoeTosa({ navigation, route }) {

  const { usuario } = route.params || ''; 
  const [nome, setNome] = useState(usuario?.nome || '');
  const [celular1, setCelular1]= useState(usuario?.celular1 || '');
  const [email, setEmail]= useState(usuario?.email || '');

  return (

    <ScrollView style={styles.container}>

      <View style={styles.menu}>

        <TouchableOpacity style={styles.icone}>
          <Ionicons name="menu" size={50} color="black" />
        </TouchableOpacity>

        <Image source={require('../Images/Logo2.png')} style={styles.logo} />

        <TouchableOpacity style={styles.icone}>
          <Ionicons name="person-circle-outline" size={50} color="black" />
        </TouchableOpacity>

      </View>

      <View style={styles.banho}>

        <Image source={require('../Images/BanhoeTosa.PNG')} style={styles.imagem} />
      
        <View style={styles.agendar}>
          <Text style={{fontSize:18, fontWeight: 'bold'}} >O cuidado que o seu pet merece</Text>
          <Text style={{ fontSize: 16 }}>Cuidamos do seu pet com carinho! Escolha o serviço ideal para manter seu amigo limpo e saudável.</Text>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Agendar</Text>
          </TouchableOpacity>
        </View>

        <Text style={{ fontSize: 20, fontWeight: 'bold', marginTop: 30 }} >Agendamento</Text>

        <Text style={{ marginTop: 20, fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>Nome completo</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu nome completo"
          placeholderTextColor="#D9D9D9"
          value={nome}
          onChangeText={setNome}
        />

        <Text style={{ fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>DDD + Celular</Text>
          <TextInput
            style={styles.input}
            placeholder="(00) 90000-0000"
            placeholderTextColor="#D9D9D9"
            value={celular1}
            onChangeText={setCelular1}
          />

        <Text style={{  fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>E-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu e-mail"
          placeholderTextColor="#D9D9D9"
          value={email}
          onChangeText={setEmail}
        />

        <View style={{flexDirection: row}}>

        <View>
          <Text style={{ fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>Data</Text>
          <TextInput
            style={styles.input}
            placeholder="dd/mm/aa"
            placeholderTextColor="#D9D9D9"
            value={Data}
            onChangeText={setData}
          />
        </View>
        
        <View style={{marginLeft: 50}}>
          <Text style={{ fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>Horario</Text>
          <TextInput
            style={styles.input}
            placeholder="00h00"
            placeholderTextColor="#D9D9D9"
            value={horario}
            onChangeText={setHorario}
          />
        </View>

      </View>


      </View>
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },

  menu: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    elevation: 4,
    height: 125,
  },

  logo: {
    width: 200,
    height: 200,
    marginBottom: -30,
  },

  imagem: {
    width: 350,
    height: 350,
    borderRadius: 15,
  },
  
  banho: {
   padding: 30,
  },

  agendar: {
   backgroundColor: '#D1E8FF', 
   borderRadius: 8,
   marginTop: 30,
   padding: 20,
  },

  icone: {
    paddingHorizontal: 25,
    marginBottom: -30,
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

});
