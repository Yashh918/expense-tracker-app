import { StyleSheet, Text } from 'react-native'
import React from 'react'
import {textStyles} from '@/constants/Typography'

const CustomText = ({children, variant = 'body', className}) => {
  return (
    <Text className={`${textStyles[variant]} ${className}`}>
      {children}
    </Text>
  )
}

export default CustomText

const styles = StyleSheet.create({})