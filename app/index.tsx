import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, Text, TextInput, TouchableOpacity, StyleSheet} from "react-native";
import { useState, useEffect } from "react"


export default function Home() {
    const [value, setValue] = useState("")
    const [animalName, setAnimalName] = useState("")

    useEffect(() => {
        loadAnimal()
    }, [])

    async function saveAnimal(){
        await AsyncStorage.setItem("animal",value)
        setAnimalName(value)
        setValue("")
    }

    async function loadAnimal() {
        const a = await AsyncStorage.getItem("animal")
        // setAnimalName(a!.toString())
        if(a == ""){
            setAnimalName("ยังไม่ได้บันทึกค่า")
        }else{
            setAnimalName(a!)
        }0
    }

    async function removeAnimal() {
        await AsyncStorage.removeItem("animal")
        setAnimalName("")
    }

    return (
        <View style={myStyle.container}>

            <Text>
                Animal : {animalName}
            </Text>

            <TextInput style={myStyle.input} value={value} onChangeText={setValue}/>

            <TouchableOpacity onPress={saveAnimal}>
                <Text>บันทึก</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={removeAnimal}>
                <Text>ลบ</Text>
            </TouchableOpacity>
        </View>
    )
}

const myStyle = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        backgroundColor:"lightgreen",
        gap:15
    },
    input:{
        borderWidth:1,
        width:"80%"
    }
})