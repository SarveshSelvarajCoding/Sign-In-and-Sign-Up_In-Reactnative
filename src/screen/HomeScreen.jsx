import { StyleSheet,Text,View,Image ,TouchableOpacity } from 'react-native'
import React from 'react'
import { fonts } from '../utils/fonts';
import {colors} from  '../utils/colors';
import { useNavigation } from '@react-navigation/native';

const HomeScreen=()=> {
    const navigation=useNavigation();
    const handleLogin=()=>{
        navigation.navigate("LOGIN");
    }
    return(
        <View style={styles.container}>
            <Image source={ require("../assets/logo.png")}
            style={styles.logo}/>
            <Image source={ require("../assets/main.png")}
            style={styles.main}/>
            <Text style={styles.title}>Welcome to Our App</Text>
            <Text style={styles.subtitle}>In this app we have a homescreen and signin and signup screens</Text>

            <View style={styles.buttonContainer}>

            <TouchableOpacity style={[styles.loginButtonWrapper,{ backgroundColor:colors.primary }]} onPress={handleLogin}>
                <Text style={styles.loginButtonText}>Log In</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[ styles.loginButtonWrapper ]}>
                <Text style={styles.signupButtonText}>Sign Up</Text>
            </TouchableOpacity>

            </View>
        </View>
    )


}
export default HomeScreen
const styles=StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"#FFFFFF",
        alignItems:"center",
    },
    logo:{
        width:150,
        height:40,
        marginVertical:80,
    },
    main:{
        width:231,
        height:250,
        marginVetical:20
    },
    title:{
        fontSize:24,
        fontFamily:fonts.Bold,

    },
    subtitle:{
        fontSize:15,
        paddingHorizontal:20,
        textAlign:"center",
        color:colors.secondary,
        marginVertical:20,
        fontFamily:fonts.Medium,
        

    },
    buttonContainer:{
        marginTop:20,
        flexDirection:"row",
        borderWidth: 2,
        borderColor:colors.primary,
        width:"80%",
        height:60,
        borderRadius:100,
    },
    loginButtonWrapper:{
        justifyContent:"center",
        alignItems:"center",
        width:"50%",
        borderRadius:98,
    },
    loginButtonText:{
        color:colors.white,
        fontSize:18,
        fontFamily:fonts.SemiBold,
    },
    signupButtonText:{
        color:colors.primary,
        fontSize:18,
        fontFamily:fonts.SemiBold,
    },
      
})
