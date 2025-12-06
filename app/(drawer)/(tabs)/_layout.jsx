import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'

const DashboardLayout = () => {
  return (
    <Tabs
        initialRouteName='cours'
        screenOptions={{
            headerShown:false
        }}
    >
        <Tabs.Screen name='cours' options={{title:'Cours'}}/>
        <Tabs.Screen name='profil' options={{title:'Profil'}}/>
    </Tabs>
  )
}

export default DashboardLayout