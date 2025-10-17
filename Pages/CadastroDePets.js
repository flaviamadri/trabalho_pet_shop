import {View,Text,TextInput,TouchableOpacity,StyleSheet,Image,ScrollView,} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import React, { useState } from 'react';
import { database } from '../config/firebase';

export default function CadastroDePets({ navigation, route}) {

  const {pet} = route.params || '';

  const [id, setId] = useState(pet?.id || '');
  const [nomePet, setNomePet] = useState(pet?.nomePet || '');
  const [especie, setEspecie] = useState(pet?.especie || '');
  const [raca, setRaca] = useState(pet?.raca || '');
  const [genero, setGenero] = useState(pet?.genero || '');
  const [dataNasc, setDataNasc] = useState(pet?.dataNasc || '');
  const [corPelo, setCorPelo] = useState(pet?.corPelo || '');
  const [peso, setPeso] = useState(pet?.peso || '');
  const [castrado, setCastrado] = useState(pet?.castrado || '');
  const [obs, setObs] = useState(pet?.obs || '');
  const [image, setImage] = useState(null);

  async function cadastrar() {

    try {
      if (nomePet == '' || nomePet == undefined) {
        throw 'Digite um nome!';
      }

      if (especie == '' || especie == undefined) {
        throw 'Escolha uma especie!';
      }

       if (raca == '' || raca == undefined) {
        throw 'Digite uma raça!';
      }

      if (genero == '' || genero == undefined) {
        throw 'Escolha um genero!';
      }

       if (corPelo == '' || corPelo == undefined) {
        throw 'Digite uma cor';
      }

      if (peso == '' || peso == undefined) {
        throw 'Digite um peso aproximado!';
      }

       if (castrado == '' || castrado == undefined) {
        throw 'Escolha um opção!';
      }

      let dataForm = {nomePet, especie, raca, genero, dataNasc, corPelo, peso, castrado, obs, image,};

      if (id) {

        await database
          .ref('pet/' + id)
          .update(dataForm)
          .then((snapshot) => {
            console.log('Registro editado com sucesso!' + snapshot.key);
          })
          .catch((error) => {
            console.log(error);
          });

      } else {

        await database
          .ref('pet')
          .push(dataForm)
          .then((snapshot) => {
            console.log('Registro salvo com sucesso!' + snapshot.key);
          })
          .catch((error) => {
            console.log(error);
          });
      }

      navigation.navigate('Home');
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <ScrollView>

      <View style={styles.container2}>

        <Text style={{marginTop: 10, fontSize: 20, marginBottom: 8, fontWeight: 'bold',}}>Nome do Pet</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o nome do seu Pet"
          placeholderTextColor="#D9D9D9"
          value={nomePet}
          onChangeText={setNomePet}
        />

        <Text style={{ fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>Espécie</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={especie}
            onValueChange={(itemValue) => setEspecie(itemValue)}>
            <Picker.Item label="Selecione..." value="" />
            <Picker.Item label="Cachorro" value="cachorro" />
            <Picker.Item label="Gato" value="gato" />
            <Picker.Item label="Outro" value="outro" />
          </Picker>
        </View>

        <Text style={{ fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>Raça</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite a raça do seu Pet"
          placeholderTextColor="#D9D9D9"
          value={raca}
          onChangeText={setRaca}
        />

        <Text style={{ fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>Genero</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={genero}
            onValueChange={(itemValue) => setGenero(itemValue)}>
            <Picker.Item label="Selecione..." value="" />
            <Picker.Item label="Femea" value="femea" />
            <Picker.Item label="Macho" value="macho" />
          </Picker>
        </View>

        <Text style={{ fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>Data de nascimento</Text>
        <TextInput
          style={styles.input}
          placeholder="dd/mm/aaaa"
          placeholderTextColor="#D9D9D9"
          value={dataNasc}
          onChangeText={setDataNasc}
        />

        <Text style={{ fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>Cor da pelagem</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite a cor da pelagem do seu Pet"
          placeholderTextColor="#D9D9D9"
          value={corPelo}
          onChangeText={setCorPelo}
        />

        <Text style={{ fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>Peso aproximado</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o peso aproximado do seu Pet"
          placeholderTextColor="#D9D9D9"
          value={peso}
          onChangeText={setPeso}
        />

        <Text style={{ fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>Castrado</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={castrado}
            onValueChange={(itemValue) => setCastrado(itemValue)}>
            <Picker.Item label="Selecione..." value="" />
            <Picker.Item label="Sim" value="sim" />
            <Picker.Item label="Não" value="nao" />
          </Picker>
        </View>

        <Text style={{ fontSize: 20, marginBottom: 8, fontWeight: 'bold' }}>Observações</Text>
        <TextInput
          style={styles.inputObs}
          placeholder="Algo que presisamos saber sobre seu Pet"
          placeholderTextColor="#D9D9D9"
          value={obs}
          onChangeText={setObs}
        />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Selecionar imagem</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={cadastrar}>
          <Text style={styles.buttonText}>Cadastrar</Text>
        </TouchableOpacity>
        
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container2: {
    backgroundColor: '#fff',
    padding: 25,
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

  inputObs: {
    width: '100%',
    height: 150,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 3,
    borderColor: '#D9D9D9',
  },

  pickerContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
    padding: 2,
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
