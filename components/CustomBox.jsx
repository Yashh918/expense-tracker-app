import { StyleSheet, View } from 'react-native'
import React from 'react'

const CustomBox = ({children, shadowBox, mainBox}) => {
  return (
    <View>
      <View 
        className={`absolute w-full h-full top-1 left-1 bg-stone-600 ${shadowBox} rounded-lg`}
      />
      <View 
        className={`p-4 border-t border-l border-stone-600 bg-white ${mainBox} rounded-lg`}>
        {children}
      </View>
    </View>
  )
}

export default CustomBox

const styles = StyleSheet.create({})