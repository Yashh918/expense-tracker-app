import { Pressable, StyleSheet, TextInput, View } from "react-native"
import React, { useState } from "react"
import CustomBox from "@/components/CustomBox"
import CustomText from "@/components/CustomText"
import { textStyles } from "@/constants/Typography"
import { router } from "expo-router"
import { useAuth } from "@/context/AuthContext"

const Signup = () => {
  const inputStyle = "px-4 py-2 bg-stone-100 mb-4"

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [email, setEmail] = useState("")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")

  const { signup } = useAuth()
  const handleSignup = () => {
    signup({
      username,
      password,
      email,
      firstName,
      lastName,
    })
  }

  return (
    <View className="flex-1 items-center justify-center bg-stone-100">
      <CustomBox>
        <CustomText variant="display" className="mb-4">
          Login
        </CustomText>
        <TextInput
          placeholder="username"
          value={username}
          onChangeText={(text) => setUsername(text)}
          className={`${textStyles["body"]} ${inputStyle}`}
          placeholderTextColor="#a8a29e"
        />
        <TextInput
          placeholder="email"
          value={email}
          onChangeText={(text) => setEmail(text)}
          className={`${textStyles["body"]} ${inputStyle}`}
          placeholderTextColor="#a8a29e"
        />
        <TextInput
          placeholder="first name"
          value={firstName}
          onChangeText={(text) => setFirstName(text)}
          className={`${textStyles["body"]} ${inputStyle}`}
          placeholderTextColor="#a8a29e"
        />
        <TextInput
          placeholder="last name"
          value={lastName}
          onChangeText={(text) => setLastName(text)}
          className={`${textStyles["body"]} ${inputStyle}`}
          placeholderTextColor="#a8a29e"
        />
        <TextInput
          placeholder="password"
          value={password}
          onChangeText={(text) => setPassword(text)}
          secureTextEntry
          className={`${textStyles["body"]} ${inputStyle}`}
          placeholderTextColor="#a8a29e"
        />
      </CustomBox>

      <Pressable className="mt-8" onPress={handleSignup}>
        <CustomBox>
          <CustomText variant="heading">Submit</CustomText>
        </CustomBox>
      </Pressable>

      <Pressable className="mt-4" onPress={() => router.push("/login")}>
        <CustomBox>
          <CustomText variant="heading">Login</CustomText>
        </CustomBox>
      </Pressable>
    </View>
  )
}

export default Signup

const styles = StyleSheet.create({})
