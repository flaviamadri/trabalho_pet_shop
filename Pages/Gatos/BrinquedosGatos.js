import {View,Text,TouchableOpacity,StyleSheet,Image,ScrollView,} from 'react-native';
import React from 'react';

export default function BrinquedosGatos({ navigation }) {
  const produtos = [
    {
      id: '1',
      nome: 'Brinquedo Arranhador Chalesco Kitty',
      preco: 'R$ 86,59',
      imagem: 'https://http2.mlstatic.com/D_NQ_NP_2X_658319-MLA79539559874_102024-F.webp', 
    },
    {
      id: '2',
      nome: 'Brinquedo Jambo Rato Natural Catnip',
      preco: 'R$ 18,28',
      imagem: 'https://www.petlove.com.br/images/products/185421/product/3102080.jpg?1627601908', 
    },
   {
      id: '3',
      nome: 'Brinquedo Porta Petisco Lagartixa - 4u',
      preco: 'R$ 19,99',
      imagem: 'https://www.petlove.com.br/images/products/261996/product/Brinquedo_Porta_Petisco_Lagartixa_31027516797_%285%29.png?1662732817', 
    },
    {
      id: '4',
      nome: 'Brinquedo Pet Injet Cat Crazy Lilás',
      preco: 'R$ 98,96' ,
      imagem: 'https://www.petlove.com.br/images/products/180900/product/311681_1.jpg?1627592416', 
    },
    {
      id: '5',
      nome: 'Brinquedo Fatcat Kitten Little Verde',
      preco: 'R$ 35,14',
      imagem: 'https://www.petlove.com.br/images/products/195487/product/Brinquedo_Fatcat_Gatos_Kitten_Little_Verde_1850882.jpg?1627627191', 
    },
    {
      id: '6',
      nome: 'Brinquedo Chalesco Kit Bolinha e Ratinho de Sisal',
      preco: 'R$ 19,19' ,
      imagem: 'https://www.petlove.com.br/images/products/211047/product/Brinquedo_Chalesco_Kit_Bolinha_e_Ratinho_de_Sisal_para_Gatos_3107590_1.jpg?1627676962',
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
