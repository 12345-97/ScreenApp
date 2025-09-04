import React from 'react'
import {View, Text, TextInput} from "react-native"
import Login from '../Component/Login'
import { createStackNavigator } from '@react-navigation/stack'
import APIList from '../Component/APIList'
import DetailScreen from '../Component/DetailScreen'
import AllDataScreen from '../Component/AllDataScreen'
import CounterApp from '../Component/CounterApp'



const StackNav=()=>{
const Stack= createStackNavigator();


return (<Stack.Navigator initialRouteName='Login'>
<Stack.Screen component={Login} name="Login" options={{headerShown:false}}/>
<Stack.Screen component={APIList} name="APIList"  options={{headerShown:false}}/>
<Stack.Screen component={DetailScreen} name="DetailScreen"  options={{headerShown:false}}/>
<Stack.Screen component={AllDataScreen} name="AllDataScreen"  options={{headerShown:false}}/>
<Stack.Screen component={CounterApp} name="CounterApp" options={{headerTitleStyle:{color:'#aa50beff'}, 
headerStyle:{backgroundColor:'#aa50beff'}}}/>
</Stack.Navigator>
);

}


export default  StackNav;