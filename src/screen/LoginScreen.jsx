import { StyleSheet,Text,View,Image ,TouchableOpacity } from 'react-native'
import React from 'react'
import { fonts } from '../utils/fonts';
import {colors} from  '../utils/colors';
import { Ionicons } from '@expo/vector-icons';
const LoginScreen=()=> {
    return(
        <View style={styles.container}>
            <TouchableOpacity>
                <Ionicons
                name={"arrow-back-outline"}
                size={40}
                color={colors.primary}
                />
            </TouchableOpacity>
        </View>
    )


}
export default LoginScreen
const styles=StyleSheet.create({
    container:{
       
    },
});