import {View,Text,TouchableOpacity,StyleSheet,Image,ScrollView,} from 'react-native';
import React from 'react';

export default function AcessoriosGatos({ navigation }) {
  const produtos = [
    {
      id: '1',
      nome: 'Coleira reflexiva para animais de estimação',
      preco: 'R$ 28,30',
      imagem: 'https://m.media-amazon.com/images/I/81xZZyqw5wL._AC_SX569_.jpg', 
    },
    {
      id: '2',
      nome: 'Comedouro Pet Games Cat Eat Roxo',
      preco: 'R$ 40,46',
      imagem: 'https://www.petlove.com.br/images/products/247370/product/Comedouro_Pet_Games_Cat_Eat_0004_Cat_Eat_-_Roxo_1886174.jpg?1633101236', 
    },
   {
      id: '3',
      nome: 'Refil Furacão Pet para Filtro Fonte',
      preco: 'R$ 16,45',
      imagem: 'https://www.petlove.com.br/images/products/204227/product/Refil_Furac%C3%A3o_Pet_para_Filtro_Fonte_1560011_1.jpg?1627655224', 
    },
    {
      id: '4',
      nome: 'Fonte Bebedouro Kroco Preto para Gatos',
      preco: 'R$ 43,11' ,
      imagem: 'https://www.petlove.com.br/images/products/280482/product/1_%287%29.jpg?1715863060', 
    },
    {
      id: '5',
      nome: 'Comedouro The Pets Brasil Inox Patas Relevo',
      preco: 'R$ 14,12',
      imagem: 'https://www.petlove.com.br/images/products/200127/product/Comedouro_The_Pets_Brasil_Inox_Patas_Relevo_para_C%C3%A3es_1963346.jpg?1627642695', 
    },
    {
      id: '6',
      nome: 'Auto Escovamento de Parede p/ Gatos c/ Catnip',
      preco: 'R$ 50,00' ,
      imagem: 'https://cdn.awsli.com.br/600x450/2582/2582939/produto/26887368037bf2797cf.jpg',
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
