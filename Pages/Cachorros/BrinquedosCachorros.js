import {View,Text,TouchableOpacity,StyleSheet,Image,ScrollView,} from 'react-native';
import React from 'react';

export default function BrinquedosCachorros({ navigation }) {

  const produtos = [
    {
      id: '1',
      nome: 'Brinquedo Chalesco Pelúcia Macaco',
      preco: 'R$ 32,10',
      imagem: 'https://www.petlove.com.br/images/products/284416/product/2.jpg?1720807280', 
    },
    {
      id: '2',
      nome: 'Bolinha Reserva Pet Foam',
      preco: 'R$ 39,50',
      imagem: 'https://www.petlove.com.br/images/products/267131/product/Bolinha_Reserva_Pet_Foam_31027520134.jpg?1678987178', 
    },
   {
      id: '3',
      name: 'Kit de Brinquedos Furacão Pet para Raças Médias',
      preco: 'R$ 62,25',
      imagem: 'https://www.petlove.com.br/images/products/176981/product/Kit-de-Brinquedos-Furac%C3%A3o-Pet-para-Ra%C3%A7as-M%C3%A9dias.jpg?1627582035', 
    },
    {
      id: '4',
      nome: 'Brinquedo Sonoro The Pets Brasil Frango Gritador',
      preco: 'R$ 12,72' ,
      imagem: 'https://http2.mlstatic.com/D_NQ_NP_2X_947017-MLU74377120052_022024-F.webp', 
    },
    {
      id: '5',
      name: 'Brinquedo Jambo Osso Tuff Nylon',
      preco: 'R$ 44,92',
      imagem: 'https://www.petlove.com.br/images/products/193599/product/1786652_m_c%C3%B3pia.jpg?1627621496', 
    },
    {
      id: '6',
      nome: 'Brinquedo American Pets Swift Azul',
      preco: 'R$ 23,90' ,
      imagem: 'https://www.petlove.com.br/images/products/178480/product/3109849.jpg?1627586404', 
    },

  ];


   return (

    <ScrollView style={styles.container}>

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
