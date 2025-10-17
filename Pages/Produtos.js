import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, TextInput} from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function Produtos({ navigation }) {

  const produtos = [
  { id: '1', nome: 'Areia Higiênica Cansei de Ser Gato Biodegradável Grãos Médios', preco: 'R$ 39,99', imagem:'https://images.petz.com.br/fotos/1689698687280.jpg'},
  { id: '2', nome: 'Alimento Natural Papapets Zooverti Sênior para Cães', preco: 'R$ 27,90', imagem: 'https://www.petlove.com.br/images/products/283238/product/Tratadas_0002_lata_300g_zooverti_senior_01__reduzido.jpg?1718282178'},
  { id: '3', nome: 'Pente American Pets Antipulgas - Cores Variadas', preco: 'R$ 11,59', imagem: 'https://www.petlove.com.br/images/products/42691/product/70243.jpg?1627501476' },
  { id: '4', nome: 'Ração Seca Nutrilus Pro+ Frango & Carne para Raças Pequenas', preco: 'R$ 129,50', imagem: 'https://www.petlove.com.br/images/products/267815/product/Ra%C3%A7%C3%A3o_Seca_Nutrilus_Pro__Frango___Carne_para_C%C3%A3es_Adultos_de_Ra%C3%A7as_Pequenas_!.jpg?1681215307'},
  ];
  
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

      <View style={styles.container2}>

        <TextInput
          style={styles.input}
          placeholder="O que seu pet precisa?"
          placeholderTextColor="#D9D9D9"
        />
        
      </View>

      <View style={styles.botoes}>

        <TouchableOpacity style={styles.botoes2} onPress={() => navigation.navigate('ProdutosCachorros')}>
          <Image source={require('../Images/Cachorro.png')} style={styles.imagem} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.botoes2} onPress={() => navigation.navigate('ProdutosGatos')}>
          <Image source={require('../Images/Gatos.png')} style={styles.imagem2} />
        </TouchableOpacity>

      </View>

      <Text style={{fontSize: 20, fontWeight: 'bold', marginTop: 30, marginLeft: 30 }}>Produtos recomendados</Text>
     
      <View style={styles.produtosContainer}>

        {produtos.map((produto) => (

          <TouchableOpacity key={produto.id} style={styles.produtos2}>

            <View style={styles.produtoQuadrado}>
              <Image source={{ uri: produto.imagem }} style={styles.produtoImagem} />
            </View>

            <Text style={styles.nome}>{produto.nome}</Text>
            <Text style={styles.preco1}>A partir de</Text>
            <Text style={styles.preco}>{produto.preco}</Text>

          </TouchableOpacity>

        ))}

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  
  botoes:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center', 
    paddingHorizontal: 30,
  },

  container2: { 
    padding: 30,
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

  botoes2:{
    width: '47%',
    height: 80,
    backgroundColor: '#D9D9D9',
    borderRadius: 15,
    alignItems: 'center',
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
    width: 115, 
    height: 115,
    marginTop: -35,
  },

  imagem2: {
    width: 120, 
    height: 120,
    marginTop: -40,
  },

  icone: {
    paddingHorizontal: 25,
    marginBottom: -30,
  },

  produtosContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    marginTop: 20,
  },

  produtos2: {
    width: '47%',
    alignItems: 'center',
    marginBottom: 20, 
  },

  produtoQuadrado: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#D9D9D9',
    paddingVertical: 10,
    height: 165,
  },

  produtoImagem: {
    marginTop: 9,
    width: 125,
    height: 125,
  },

  nome: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 7,
    width: '89%',
    textAlign: 'justify',
  },

  preco1: {
    fontSize: 14,
    textAlign: 'left',
    width: '89%',
    marginTop: 2,
  },

  preco: {
    fontSize: 16,
    textAlign: 'left',
    width: '89%',
    marginTop: 2,
    fontWeight: 'bold',
  },
});
