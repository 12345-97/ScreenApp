import React, { useState, useEffect } from 'react';
import { View, Text, Button, Alert, FlatList, StyleSheet, TouchableOpacity } from "react-native";

const APIList = ({ navigation }) => {
  const [data, setData] = useState([]);

  const StoreData = { 
    title: "Top 10 Tips to Improve Your Coding Skills",
    body: "Practicing daily coding challenges, contributing to open-source, and building real projects are the best ways to improve your skills."
  }

  const handlePostAPI = async () => {
    try {
      let response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(StoreData)
      });

      let Result = await response.json();

      
      setData(prev => [Result, ...prev]);

      
     navigation.navigate('DetailScreen', {postedData:Result});

    } catch (error) {
      Alert.alert('Something went wrong', error.message);
    }
  }

  useEffect(() => {
    const getData = async () => {
      try {
        let response = await fetch('https://jsonplaceholder.typicode.com/posts');
        let result = await response.json();
        setData(result);
      } catch (error) {
        Alert.alert('No data found', error.message);
      }
    }
    getData();
  }, []);

  return (
<View style={styles.container}>
      
      <TouchableOpacity style={[styles.button, { backgroundColor: '#4caf50' }]} onPress={handlePostAPI}>
        <Text style={styles.buttonText}>Click to See Post Data</Text>
      </TouchableOpacity>

      
      <TouchableOpacity
        style={[styles.button, { backgroundColor: '#2196f3' }]}
        onPress={() => navigation.navigate('AllDataScreen', { allData: data })}
      >
        <Text style={styles.buttonText}>Click to see All Post Data</Text>
      </TouchableOpacity>

    
      <TouchableOpacity
        style={[styles.button, { backgroundColor: '#ff9800' }]}
        onPress={() => navigation.navigate('CounterApp')}
      >
        <Text style={styles.buttonText}>Go to Counter App</Text>
      </TouchableOpacity>

    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  button: {
    width: '80%',
    paddingVertical: 15,
    borderRadius: 10,
    marginVertical: 10,
    alignItems: 'center',
    elevation: 3, 
    shadowColor: '#000', 
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});


export default APIList;
