import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FontAwesome } from '@expo/vector-icons';

const Stack = createNativeStackNavigator();

function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <FontAwesome name="user-circle" size={80} color="#fcfdfd" />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        onChangeText={setEmail}
        value={email}
        placeholder="Insira o email"
        placeholderTextColor="#ddd"
      />

      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={styles.input}
        onChangeText={setSenha}
        value={senha}
        placeholder="Insira a senha"
        placeholderTextColor="#ddd"
        secureTextEntry
      />

      <TouchableOpacity
        style={[styles.button, styles.Botao1]}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.Botao2]}
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={styles.buttonText}>Criar Conta</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

function Cadastro({ navigation }) {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.leftIcon}
          onPress={() => navigation.goBack()}
        >
          <FontAwesome name="arrow-left" size={22} color="#2926db" />
        </TouchableOpacity>

        <Text style={styles.headerText}>Cadastro</Text>
      </View>

      <View style={styles.container}>
        <Text style={styles.label}>Nome</Text>
        <TextInput style={styles.input} />

        <Text style={styles.label}>CPF</Text>
        <TextInput style={styles.input} />

        <Text style={styles.label}>Email</Text>
        <TextInput style={styles.input} />

        <Text style={styles.label}>Senha</Text>
        <TextInput style={styles.input} secureTextEntry />

        <TouchableOpacity style={[styles.button, styles.Botao1]}>
          <Text style={styles.buttonText}>Salvar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function Contatos({ navigation }) {
  const users = [
    { name: 'Richard Guilherme', phone: '81 99789-3760' },
    { name: 'Felipe Melo', phone: '81 98754-4354' },
    { name: 'Nilson Cardoso', phone: '81 98766-5465' },
  ];

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Lista de Contatos</Text>

        <TouchableOpacity
          style={styles.rightIcon}
          onPress={() => navigation.navigate('CadContato')}
        >
          <FontAwesome name="plus" size={22} color="#1e20cc" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={{
          alignItems: 'center',
          paddingVertical: 10,
        }}
      >
        {users.map((user, index) => (
          <TouchableOpacity
            key={index}
            style={{ width: '100%', alignItems: 'center' }}
            onPress={() =>
              navigation.navigate('AltContato', { contato: user })
            }
          >
            <View style={styles.contactCard}>
              <View style={styles.contactRow}>
                <View style={styles.avatar}>
                  <FontAwesome name="user" size={20} color="#391ed1" />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.contactName}>{user.name}</Text>
                  <Text style={styles.contactPhone}>{user.phone}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function CadContato({ navigation }) {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.leftIcon}
          onPress={() => navigation.goBack()}
        >
          <FontAwesome name="arrow-left" size={22} color="#2c1acf" />
        </TouchableOpacity>

        <Text style={styles.headerText}>Contato</Text>
      </View>

      <View style={styles.container}>
        <Text style={styles.label}>Nome</Text>
        <TextInput style={styles.input} />

        <Text style={styles.label}>Email</Text>
        <TextInput style={styles.input} />

        <Text style={styles.label}>Telefone</Text>
        <TextInput style={styles.input} />

        <TouchableOpacity style={[styles.button, styles.Botao1]}>
          <Text style={styles.buttonText}>Salvar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function AltContato({ navigation, route }) {
  const { contato } = route.params;

  const [nome, setNome] = useState(contato.name);
  const [telefone, setTelefone] = useState(contato.phone);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.leftIcon}
          onPress={() => navigation.goBack()}
        >
          <FontAwesome name="arrow-left" size={22} color="#4017d6" />
        </TouchableOpacity>

        <Text style={styles.headerText}>Contato</Text>
      </View>

      <View style={styles.container}>
        <Text style={styles.label}>Nome</Text>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} />

        <Text style={styles.label}>Telefone</Text>
        <TextInput
          style={styles.input}
          value={telefone}
          onChangeText={setTelefone}
        />

        <TouchableOpacity style={[styles.button, styles.Botao1]}>
          <Text style={styles.buttonText}>Alterar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.Botao2]}>
          <Text style={styles.buttonText}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Cadastro" component={Cadastro} />
          <Stack.Screen name="Home" component={Contatos} />
          <Stack.Screen name="CadContato" component={CadContato} />
          <Stack.Screen name="AltContato" component={AltContato} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d5788',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },

  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    width: 200,
    color: '#fff',
    borderColor: "#fff"
  },

  header: {
    backgroundColor: '#13a0d8',
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    position: 'relative',
  },

  headerText: {
    color: '#124ebe',
    fontSize: 18,
    fontWeight: 'bold',
  },

  leftIcon: {
    position: 'absolute',
    left: 20,
  },

  rightIcon: {
    position: 'absolute',
    right: 20,
  },

  contactCard: {
    backgroundColor: '#31c1fa',
    padding: 15,
    borderWidth: 1,
    borderColor: '#2888e2',
    width: '90%',
    borderRadius: 10,
    marginVertical: 6,
    elevation: 3,
  },

  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },

  contactName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff'
  },

  contactPhone: {
    color: '#fff',
  },

  button: {
    width: 220,
    height: 45,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },

  Botao1: {
    backgroundColor: '#ffffff',
  },

  Botao2: {
    backgroundColor: '#fbfcfb',
  },

  buttonText: {
    color: '#1b8be7',
    fontSize: 15,
    fontWeight: '600',
  },

  label: {
    color: '#fff',
  }
});