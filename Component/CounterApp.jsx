import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, TouchableOpacity } from "react-native";
import LinearGradient from 'react-native-linear-gradient';


const CounterApp = () => {

    const [increment, setIncreament] = useState(0);
    const [decrement, setDecrement] = useState(30);
    return (<LinearGradient
        colors={['#aa50beff', '#f785eaff', '#c499f8ff']} style={styles.gradient}>
        <View style={styles.container}><Text style={styles.text}>Counter App</Text>
            <View style={styles.innerContainer}>

                <Text style={styles.textin}>{increment}</Text>
                <TouchableOpacity onPress={() => setIncreament(increment + 1)} style={styles.buttonStyle}>
                    <Text style={[styles.textInc]}>Increment +</Text>
                </TouchableOpacity>


                <Text style={styles.textDe}>{decrement}</Text>

                <TouchableOpacity onPress={() => setDecrement(decrement - 1)}>
                    <Text style={[styles.textdec]}>decrement -</Text>
                </TouchableOpacity>



            </View>
        </View>
    </LinearGradient>
    );
}

const styles = StyleSheet.create({


    gradient: {
        flex: 1
    },

    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal:20,


    },

    text: {
        textAlign: 'center',
        fontSize: 28,
        fontWeight: 'bold',
        paddingTop: 50,
        color: 'white'


    },

    innerContainer: {

        flex: 1,

        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(254, 247, 247, 1)',
        marginTop: 80,
        marginBottom: 80,
        marginLeft: 30,
        marginRight: 30,

        borderRadius: 10,


        shadowColor: 'black',
        shadowOpacity: 0.6,
        elevation: 5
    },

    textInc: {
        textAlign: "center",
        borderWidth: 1,
        padding: 10,
        borderRadius: 10,
        backgroundColor: 'rgba(244, 235, 235, 1)',
        shadowOpacity: 0.6,
        elevation: 5,
        color: "white",
        shadowColor: 'green',
        borderColor: 'green',
        backgroundColor: 'green',
        fontSize:20
    },

    textdec: {
        textAlign: "center",
        borderWidth: 1,
        padding: 10,
        borderRadius: 10,
        backgroundColor: 'rgba(232, 227, 227, 1)',
        shadowOpacity: 0.6,
        elevation: 5,
        color: "white",
        shadowColor: 'red',
        borderColor: 'red',
        backgroundColor: 'red',
        fontSize:20


    },

    textin: {

        textAlign: 'center',
        fontWeight: 'bold',
        color: 'green',
         fontSize:20


    },

    textDe: {

        textAlign: 'center',
        fontWeight: 'bold',
        color: 'red',
         fontSize:20

    },
    buttonStyle: {

        marginBottom: 20
    }

})

export default CounterApp;
