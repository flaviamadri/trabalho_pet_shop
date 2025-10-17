import {View,Text,TouchableOpacity,StyleSheet,Image,ScrollView,} from 'react-native';
import React from 'react';

export default function SaudeGatos({ navigation }) {

  const produtos = [
    {
      id: '1',
      nome: 'Vermifugo Elanco Milbemax FC para Gatos de 2 Kg a 8 Kg',
      preco: 'R$ 58,99',
      imagem: 'https://www.petlove.com.br/images/products/208466/product/Vermifugo_Elanco_Milbemax_FC_para_Gatos_-_16_Comprimidos_2261657.jpg?1627668273', 
    },
    {
      id: '2',
      nome: 'Suplemento Vitz Pet Vitaminas de A a Z Sabor Carne - 1500mg ',
      preco: 'R$ 26,32',
      imagem: 'https://www.petlove.com.br/images/products/285170/product/TRATADAS_0003_01._Render_Front_Vitaminas_de_A_a_Z.jpg?1722022025', 
    },
   {
      id: '3',
      nome: 'Suplemento Organnact Promun Cat Pasta - 27 mL',
      preco: 'R$ 53,90',
      imagem: 'https://www.petlove.com.br/images/products/251688/product/Suplemento_Organnact_Promun_Cat_Pasta_1.jpg?1642082447', 
    },
    {
      id: '4',
      nome: 'Antipulgas Ceva Vectra para Gatos até 10 Kg',
      preco: 'R$ 168,05' ,
      imagem: 'https://http2.mlstatic.com/D_NQ_NP_2X_974861-MLU75437358878_042024-F.webp', 
    },
    {
      id: '5',
      nome: 'Roupa Pós Castração Pet Med Duo Dry Rosa',
      preco: 'R$ 70,37',
      imagem: 'https://www.petlove.com.br/images/products/222984/product/Roupa_P%C3%B3s_Castra%C3%A7%C3%A3o_Pet_Med_Duo_Dry_Gatos_Rosa_2490631.jpg?1627714268', 
    },
    {
      id: '6',
      nome: 'Feliway Classic Ceva',
      preco: 'R$ 360,50' ,
      imagem: 'https://www.petlove.com.br/images/products/273159/product/Feliway_Classic_Ceva_%281%29.jpg?1694437202',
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
