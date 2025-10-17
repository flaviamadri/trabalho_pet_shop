import {View,Text,TouchableOpacity,StyleSheet,Image,ScrollView,} from 'react-native';
import React from 'react';

export default function HigieneGatos({ navigation }) {

  const produtos = [
    {
      id: '1',
      nome: 'Areia Sanitária Meau Grãos Finos para Gatos - 4Kg',
      preco: 'R$ 15,22',
      imagem: 'https://www.petlove.com.br/images/products/326683/product/01._Render_Front.jpg?1736856663', 
    },
    {
      id: '2',
      nome: 'Bandeja Sanitária Furba Cinza para Gatos',
      preco: 'R$ 175,90',
      imagem: 'https://www.petlove.com.br/images/products/186186/product/FURBA_CHIC_-_PF97895.jpg?1627604192', 
    },
   {
      id: '3',
      nome: 'Granulado Higiênico de Madeira Kitty Cat - 15Kg',
      preco: 'R$ 79,90',
      imagem: 'https://www.petlove.com.br/images/products/183576/product/3110224-2_1.jpg?1627597439', 
    },
    {
      id: '4',
      nome: 'Areia Higiênica Dbest Tradicional - 2Kg',
      preco: 'R$ 21,50' ,
      imagem: 'https://www.petlove.com.br/images/products/163605/product/Areia-Higienica-Dbest-Tradicional---2kg.jpg?1627550966', 
    },
    {
      id: '5',
      nome: 'Banheiro Chalesco Cat Toillete - Azul',
      preco: 'R$ 155,00',
      imagem: 'https://www.petlove.com.br/images/products/242421/product/3105170_Banheiro_Chalesco_Cat_Toillete.jpg?1628088763', 
    },
    {
      id: '6',
      nome: 'Granulado Higiênico ProGato Pinus - 5Kg',
      preco: 'R$ 24,99' ,
      imagem: 'https://www.petlove.com.br/images/products/216852/product/Granulado_Higi%C3%AAnico_ProGato_Pinus_-_5_0_Kg_2022292_1.jpg?1627696321',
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
