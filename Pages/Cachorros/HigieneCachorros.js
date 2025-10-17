import {View,Text,TouchableOpacity,StyleSheet,Image,ScrollView,} from 'react-native';
import React from 'react';


export default function HigieneCachorros({ navigation }) {

  const produtos = [
    {
      id: '1',
      nome: 'Tapete Higiênico Super Secão Citrus - 30 unidades',
      preco: 'R$ 69,90',
      imagem: 'https://m.media-amazon.com/images/I/61dJqDNgUiL._AC_SX679_.jpg', 
    },
    {
      id: '2',
      nome: 'Tapete Higiênico São Francisco Fofo Pads para Cães - 30 unidades',
      preco: 'R$ 64,99',
      imagem: 'https://www.petlove.com.br/images/products/211707/product/Tapete_Higi%C3%AAnico_S%C3%A3o_Francisco_Fofo_Pads_para_C%C3%A3es_30-und..jpg?1627679236', 
    },
   {
      id: '3',
      nome: 'Escova Furminator New Cães Pelo Curt',
      preco: 'R$ 197,00',
      imagem: 'https://m.media-amazon.com/images/I/61kI7PKzcnL.__AC_SX300_SY300_QL70_ML2_.jpg', 
    },
    {
      id: '4',
      nome: 'Rasqueadeira Chalesco Prática',
      preco: 'R$ 19,90' ,
      imagem: 'https://www.petlove.com.br/images/products/185935/product/3101210.jpg?1627603237', 
    },
    {
      id: '5',
      nome: 'Refil Chalesco Sacolas Biodegradáveis para Kit Higiênico ',
      preco: 'R$ 28,90',
      imagem: 'https://www.petlove.com.br/images/products/164211/product/7898904628795.jpg?1627551762', 
    },
    {
      id: '6',
      nome: 'Seca Xixi Petmais Varrer Perfumado',
      preco: 'R$ 54,60' ,
      imagem: 'https://www.petlove.com.br/images/products/224841/product/Seca_Xixi_Petmais_Varrer_Perfumado_3107119-1_1KG.jpg?1627721002', 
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
