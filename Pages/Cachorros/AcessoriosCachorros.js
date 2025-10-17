import {View,Text,TouchableOpacity,StyleSheet,Image,ScrollView,} from 'react-native';
import React from 'react';

export default function AcessoriosCachorros({ navigation }) {

  const produtos = [
    {
        id: '1',
      nome: 'Bowl Future Pet para Cães e Gatos',
      preco: 'R$ 77,90',
      imagem: 'https://www.petlove.com.br/images/products/251760/product/Bowl_Future_Pet_para_C%C3%A3es_e_Gatos_-_1100_mL_2765008_%281%29.jpg?1642454448', 
    },
    {
      id: '2',
      nome: 'Veda Embalagens Pet Games Pet Fecho',
      preco: 'R$ 19,74',
      imagem: 'https://www.petlove.com.br/images/products/263487/product/Veda_Embalagens_Pet_Games_Pet_Fecho_3100737.jpg?1665061080', 
    },
   {
      id: '3',
      nome: 'Bebedouro Vida Mansa Light Polipropileno para Raças Pequenas',
      preco: 'R$ 84,91',
      imagem: 'https://www.petlove.com.br/images/products/199954/product/Bebedouro_Vida_Mansa_Light_Polipropileno_PP_Rosa_para_Ra%C3%A7as_Pequenas_-_2_L_1958211.jpg?1627642290', 
    },
    {
      id: '4',
      nome: 'Comedouro Interativo Pet Games Mini Lento Pet Fit ',
      preco: 'R$ 34,40' ,
      imagem: 'https://http2.mlstatic.com/D_NQ_NP_2X_617014-MLB45711639378_042021-F.webp', 
    },
    {
      id: '5',
      nome: 'Porta Ração Kroco Redondo Pet Food Preto',
      preco: 'R$ 50,92',
      imagem: 'https://www.petlove.com.br/images/products/280496/product/1_%283%29.jpg?1715868321', 
    },
    {
      id: '6',
      nome: 'Bico de Bebedouro Automático The Pets Brasil ',
      preco: 'R$ 30,50' ,
      imagem: 'https://www.petlove.com.br/images/products/237010/product/2649951_Bico_de_Bebedouro_Autom%C3%A1tico_The_Pets_Brasil_Cores_Sortidas.jpg?1627760961', 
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
