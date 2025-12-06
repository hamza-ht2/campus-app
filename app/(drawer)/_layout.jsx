import { View, Text } from 'react-native'
import React from 'react'
import {Drawer} from 'expo-router/drawer'
const DrawerLayout = () => {
  return (
    <Drawer>
        
        <Drawer.Screen name='(tabs)' options={{title:'home'}}/>
        <Drawer.Screen name='settings' options={{title:'Settings'}}/>
        <Drawer.Screen name='logout' options={{title:'Logout'}}/>
    </Drawer>
  )
}

export default DrawerLayout