import React from 'react';
import { View, Text, FlatList, StyleSheet } from "react-native";

const AllDataScreen = ({ route }) => {
  const { allData } = route.params;

  return (
    <View style={styles.container}>
    
      <View style={styles.header}>
        <Text style={styles.headerText}>All Posts</Text>
      </View>


      <FlatList
        data={allData}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardId}>ID: {item.id}</Text>
            <Text style={styles.cardTitle}>Title: {item.title}</Text>
            <Text style={styles.cardBody}>Description: {item.body}</Text>
          </View>
        )}
        ListFooterComponent={
          <View style={styles.footer}>
            <Text style={styles.footerText}>--- End of List ---</Text>
          </View>
        }
      />
    </View>
  );
};

export default AllDataScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f6fc',
  },
  header: {
    backgroundColor: '#4c669f',
    padding: 15,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 22,
    color: '#fff',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 5,
    marginHorizontal: 10,
    borderRadius: 10,
    elevation: 3, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  cardId: {
    fontWeight: 'bold',
    color: '#333',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 5,
    color: '#1a1a1a',
  },
  cardBody: {
    fontSize: 14,
    color: '#555',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  footerText: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#888',
  },
});
