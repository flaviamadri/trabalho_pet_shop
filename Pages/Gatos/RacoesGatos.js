import {View,Text,TouchableOpacity,StyleSheet,Image,ScrollView,} from 'react-native';
import React from 'react';

export default function RacoesGatos({ navigation }) {

  const produtos = [
    {
      id: '1',
      nome: 'Ração Seca True para Gatos Adultos Castrados - 7Kg',
      preco: 'R$ 299,90',
      imagem: 'https://www.petlove.com.br/images/products/276725/product/31027532326_Ra%C3%A7%C3%A3o_Seca_True_para_Gatos_Adultos_Castrados.png?1702581935', 
    },
    {
      id: '2',
      nome: 'Ração Seca Nutrilus Pro+ Salmão para Gatos Adultos Castrados - 10,1Kg',
      preco: 'R$ 139,12',
      imagem: 'https://www.petlove.com.br/images/products/302276/product/02._Kit_Ra%C3%A7%C3%A3o_Seca_Nutrilus_Pro__Salm%C3%A3o_para_Gatos_Adultos_Castrados_-_20_2_Kg_%282_pacotes%29.jpg?1732305503', 
    },
   {
      id: '3',
      nome: 'Ração Seca GranPlus Gourmet Salmão & Frango - 3Kg',
      preco: 'R$ 78,90',
      imagem: 'https://www.petlove.com.br/images/products/274440/product/2422000_Ra%C3%A7%C3%A3o_Seca_GranPlus_Gourmet_Salm%C3%A3o___Frango_para_Gatos_Castrados_%281%29.jpg?1696614413', 
    },
    {
      id: '4',
      nome: 'Ração Royal Canin Sterilised para Gatos Castrados - 10,1Kg',
      preco: 'R$ 432,74' ,
      imagem: 'https://agropecuariataboao.cdn.magazord.com.br/img/2022/09/produto/543/1660142541685.jpg?ims=600x600', 
    },
    {
      id: '5',
      nome: 'Ração Natural Frango e Arroz Integral Gatos Adultos - 1,5Kg',
      preco: 'R$ 92,00',
      imagem: 'https://www.petlove.com.br/images/products/270191/product/Ra%C3%A7%C3%A3o_Guabi_Natural_Frango_e_Arroz_Integral_para_Gatos_Adultos_2021032_TRANSPARENTE.jpg?1687950442', 
    },
    {
      id: '6',
      nome: 'Ração Seca Nestlé Purina Pro Plan Trato Urinário Frango Gatos Adultos - 7,5Kg',
      preco: 'R$ 295,99' ,
      imagem: 'https://carrefourbr.vtexassets.com/arquivos/ids/141336664/a92a5998886e4c5bbeac69383cc20b77.jpg?v=638484899253530000', 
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
