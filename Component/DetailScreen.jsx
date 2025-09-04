import React from 'react';
import { View, Text, Button, StyleSheet } from "react-native";
import LinearGradient from 'react-native-linear-gradient'; 

const DetailScreen = ({ route, navigation }) => {
  const { postedData } = route.params;

  return (
    <View style={styles.container}>
      
      <LinearGradient
        colors={['#4c669f', '#3b5998', '#192f6a']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <Text style={styles.headerText}>Post Details</Text>
      </LinearGradient>

    
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Data Posted Successfully!</Text>
        <Text style={styles.cardId}>ID: {postedData.id}</Text>
        <Text style={styles.cardTitleText}>Title: {postedData.title}</Text>
        <Text style={styles.cardBody}>Body: {postedData.body}</Text>
      </View>


      <View style={styles.buttonContainer}>
        <Button title="Go Back" onPress={() => navigation.goBack()} color="#3b5998" />
      </View>
    </View>
  );
}

export default DetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f6fc',
  },
  header: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  card: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  cardId: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 5,
  },
  cardTitleText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#1a1a1a',
  },
  cardBody: {
    fontSize: 14,
    color: '#555',
  },
  buttonContainer: {
    marginTop: 30,
    marginHorizontal: 40,
  },
});
