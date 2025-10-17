import {View,Text,TouchableOpacity,StyleSheet,Image,ScrollView,} from 'react-native';
import React from 'react';

export default function RacoesCachorros({ navigation }) {

  const produtos = [
    {id: '1',
      nome: 'Antipulgas e Carrapatos NexGard 28,3 mg para Cães de 4,1 a 10 Kg',
      preco: 'R$ 235,80',
      imagem: 'https://www.petlove.com.br/images/products/260159/product/Antipulgas_e_Carrapatos_NexGard_28_3_mg_para_C%C3%A3es_de_4_1_a_10_Kg_-_3_Tabletes_3105746-2_%283%29.jpg?1659559157', 
    },
    {
      id: '2',
      nome: 'Vermífugo Elanco Drontal Plus Sabor Carne Cães 35 Kg',
      preco: 'R$ 98,99',
      imagem: 'https://www.petlove.com.br/images/products/254552/product/Verm%C3%ADfugo_Bayer_Drontal_Plus_Sabor_Carne_C%C3%A3es_35_Kgg.jpg?1652384014', 
    },
   {
      id: '3',
      nome: 'Apoquel Dermatológico Zoetis para Cães',
      preco: 'R$ 264,99',
      imagem: 'https://www.petlove.com.br/images/products/179254/product/31153-2_1.jpg?1627588456', 
    },
    {
      id: '4',
      nome: 'Coleira MSD Scalibor Antiparasitas para Cães',
      preco: 'R$ 130,80' ,
      imagem: 'https://http2.mlstatic.com/D_NQ_NP_2X_770100-MLU75285195376_032024-F.webp', 
    },
    {
      id: '5',
      nome: 'Suplemento Vitz Pet Ômega 3 1000 Sabor Carne 1620mg',
      preco: 'R$ 55,92',
      imagem: 'https://www.petlove.com.br/images/products/285145/product/31027528309.jpg?1722021281', 
    },
    {
      id: '6',
      nome: 'Suplemento Vitamínico Organew Pet Forte - 100 g',
      preco: 'R$ 34,90' ,
      imagem: 'https://m.media-amazon.com/images/I/51rRdgfVsbL.__AC_SY300_SX300_QL70_ML2_.jpg', 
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
