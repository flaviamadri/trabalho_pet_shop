import React from 'react';
import {View,Text,StyleSheet,FlatList,TouchableOpacity,Image,ScrollView,} from 'react-native';
import { IconButton } from 'react-native-paper';

export default function ProdutosGatos({ navigation }) {

  const produtos = [
      {
        id: '1',
        nome: 'Ração Seca Nutrilus Pro+ Frango para Gatos Adultos Castrados',
        preco: 'R$ 133,52',
        imagem:'https://www.petlove.com.br/images/products/275774/product/31027528677_Ra%C3%A7%C3%A3o_Seca_Nutrilus_Pro__Frango_para_Gatos_Adultos_%281%29.jpg?1700690038',
      },
      {
        id: '2',
        nome: 'Escova Furminator New Gatos Pelo Longo',
        preco: 'R$ 197,00',
        imagem: 'https://m.media-amazon.com/images/I/61ijx9uxhBL.__AC_SX300_SY300_QL70_ML2_.jpg',
      },
      {
        id: '3',
        nome: 'Cama Janeleira Kroco Natural com Carpete Preto para Gatos',
        precoco: 'R$ 52,43',
        imagem: 'https://www.petlove.com.br/images/products/282206/product/Teste_7.jpg?1717681981',
      },
      {
        id: '4',
        nome: 'Kit Gato Luxo 3X1 Pet Injet Branco e Rosa',
        preco: 'R$ 48,99',
        imagem: 'https://www.petlove.com.br/images/products/209150/product/Kit_Gato_Luxo_3X1_Pet_Injet__-_Branco_e_Rosa_2327234.jpg?1627670423',
      },
    ];

 return (

      <ScrollView style={styles.container}>

      <View style={styles.paginas}>
      
        <TouchableOpacity style={styles.categorias} onPress={() => navigation.navigate('RacoesGatos')}>
        <Text style={styles.links} >RAÇÃO</Text>
        <IconButton icon="chevron-right" size={35} style={styles.icone}/>
        </TouchableOpacity>

        <View style={styles.line} />

        <TouchableOpacity style={styles.categorias} onPress={() => navigation.navigate('HigieneGatos')}>
        <Text style={styles.links}>HIGIENE E LIMPEZA</Text>
        <IconButton icon="chevron-right" size={35} style={styles.icone}/>
        </TouchableOpacity>

        <View style={styles.line} />

        <TouchableOpacity style={styles.categorias} onPress={() => navigation.navigate('SaudeGatos')}>
        <Text style={styles.links}>SAÚDE</Text>
        <IconButton icon="chevron-right" size={35} style={styles.icone}/>
        </TouchableOpacity>

        <View style={styles.line} />

        <TouchableOpacity style={styles.categorias} onPress={() => navigation.navigate('AcessoriosGatos')}>
        <Text style={styles.links}>ACESSÓRIOS</Text>
        <IconButton icon="chevron-right" size={35} style={styles.icone}/>
        </TouchableOpacity>

        <View style={styles.line} />

        <TouchableOpacity style={styles.categorias} onPress={() => navigation.navigate('BrinquedosGatos')}>
        <Text style={styles.links}>BRINQUEDOS</Text>
        <IconButton icon="chevron-right" size={35} style={styles.icone}/>
        </TouchableOpacity>

        <View style={styles.line} />

      </View>

      <Text style={{fontSize: 20, fontWeight: 'bold', marginLeft: 30 }}>Produtos recomendados</Text>
     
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
    backgroundColor: '#fff',
  },

  line: {
    width: '100%',  
    height: 3,     
    backgroundColor: '#D9D9D9',  
  },

  icone:{
    marginTop: -4,
    marginRight: -5,
  },

  produtosContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    marginTop: 20,
  },

  categorias:{
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  produtos2: {
    width: '47%',
    alignItems: 'center',
    marginBottom: 20, 
  },

  links:{
   fontSize: 20,
   fontWeight: 'bold',
   marginBottom: 10,
   marginTop: 10,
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

  paginas:{
    paddingHorizontal: 30,
    paddingVertical: 30,
  },
  
});
