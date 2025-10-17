import React from 'react';
import {View,Text,StyleSheet,FlatList,TouchableOpacity,Image,ScrollView,} from 'react-native';
import { IconButton } from 'react-native-paper';

export default function ProdutosCachorros({ navigation }) {

  const produtos = [
  { 
    id: '1', 
    nome: 'Bowl Future Pet para Cães e Gatos', 
    preco: 'R$ 77,90', 
    imagem:'https://www.petlove.com.br/images/products/251760/product/Bowl_Future_Pet_para_C%C3%A3es_e_Gatos_-_1100_mL_2765008_%281%29.jpg?1642454448'},
  { 
    id: '2', 
    nome: 'Brinquedo Chalesco Pelúcia Macaco', 
    preco: 'R$ 32,10', 
    imagem: 'https://www.petlove.com.br/images/products/284416/product/2.jpg?1720807280'},
  { 
    id: '3', 
    nome: 'Tapete Higiênico São Francisco Fofo Pads para Cães - 30 unidades', 
    preco: 'R$ 64,99', 
    imagem: 'https://www.petlove.com.br/images/products/211707/product/Tapete_Higi%C3%AAnico_S%C3%A3o_Francisco_Fofo_Pads_para_C%C3%A3es_30-und..jpg?1627679236' },
  { 
    id: '4', 
    nome: 'Ração Seca Suprema Sabor Carne para Cães Adultos - 20Kg',
    preco: 'R$ 127,90', 
    imagem: 'https://www.petlove.com.br/images/products/282485/hd_no_extent/3107549.jpg?1717781344'},
  ];

    return (

      <ScrollView style={styles.container}>

      <View style={styles.paginas}>
      
        <TouchableOpacity style={styles.categorias} onPress={() => navigation.navigate('RacoesCachorros')}>
        <Text style={styles.links} >RAÇÃO</Text>
        <IconButton icon="chevron-right" size={35} style={styles.icone}/>
        </TouchableOpacity>

        <View style={styles.line} />

        <TouchableOpacity style={styles.categorias} onPress={() => navigation.navigate('HigieneCachorros')}>
        <Text style={styles.links}>HIGIENE E LIMPEZA</Text>
        <IconButton icon="chevron-right" size={35} style={styles.icone}/>
        </TouchableOpacity>

        <View style={styles.line} />

        <TouchableOpacity style={styles.categorias} onPress={() => navigation.navigate('SaudeCachorros')}>
        <Text style={styles.links}>SAÚDE</Text>
        <IconButton icon="chevron-right" size={35} style={styles.icone}/>
        </TouchableOpacity>

        <View style={styles.line} />

        <TouchableOpacity style={styles.categorias} onPress={() => navigation.navigate('AcessoriosCachorros')}>
        <Text style={styles.links}>ACESSÓRIOS</Text>
        <IconButton icon="chevron-right" size={35} style={styles.icone}/>
        </TouchableOpacity>

        <View style={styles.line} />

        <TouchableOpacity style={styles.categorias} onPress={() => navigation.navigate('BrinquedosCachorros')}>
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
