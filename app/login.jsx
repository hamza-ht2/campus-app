import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import {useRouter} from 'expo-router'
const login = () => {
    const router = useRouter()
    const [pseudo, setPseudo] = useState('')
    const rightPseudo = 'az123psd'
    const handleSubmit = ()=>{
        if(pseudo.trim()!==rightPseudo){
            Alert.alert('Error','False Pseudo')
            return;
        }
        router.replace('/(drawer)/(tabs)/cours');
    }
  return (
    <View style={styles.container}>
      <Text>login</Text>
      <TextInput placeholder='Pseudo' value={pseudo} onChangeText={setPseudo} style={styles.input}/>
      <Pressable onPress={handleSubmit} style={styles.btn}>
        <Text style={{color:'#fff'}}>Submit</Text>
      </Pressable>
    </View>
  )
}

export default login

const styles = StyleSheet.create({
    container : {
        flex:1,
        justifyContent:'center',
        alignItems:'center'
    },
    input : {
        width:'80%',
        marginBottom:20,
        padding:20,
        borderWidth:1,
        borderRadius:6
    },
    btn : {
        padding:16,
        borderRadius:6,
        backgroundColor:'black'
    }
})