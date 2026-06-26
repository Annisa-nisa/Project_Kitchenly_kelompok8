import React from 'react';
import { View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import AddRecipeScreen from '../screens/AddRecipeScreen';
import DetailRecipeScreen from '../screens/DetailRecipeScreen';
import EditRecipeScreen from '../screens/EditRecipeScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Custom high-quality vector icons using View elements (no external font dependencies required)
const HomeIcon = ({ color, size }) => {
  const roofStyle = {
    borderLeftWidth: size * 0.45,
    borderRightWidth: size * 0.45,
    borderBottomWidth: size * 0.35,
    borderBottomColor: color,
  };
  const bodyStyle = {
    width: size * 0.7,
    height: size * 0.4,
    backgroundColor: color,
  };
  const doorStyle = {
    width: size * 0.25,
    height: size * 0.25,
  };

  return (
    <View style={[styles.iconContainer, { width: size, height: size }]}>
      {/* Roof */}
      <View style={[styles.homeRoof, roofStyle]} />
      {/* Body */}
      <View style={[styles.homeBody, bodyStyle]}>
        {/* Door */}
        <View style={[styles.homeDoor, doorStyle]} />
      </View>
    </View>
  );
};

const AddIcon = ({ color, size }) => {
  const circleStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
    borderColor: color,
  };
  const horizontalLineStyle = {
    width: size * 0.45,
    backgroundColor: color,
  };
  const verticalLineStyle = {
    height: size * 0.45,
    backgroundColor: color,
  };

  return (
    <View style={[styles.addCircle, circleStyle]}>
      <View style={[styles.addLineHorizontal, horizontalLineStyle]} />
      <View style={[styles.addLineVertical, verticalLineStyle]} />
    </View>
  );
};

const ProfileIcon = ({ color, size }) => {
  const containerStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
    borderColor: color,
  };
  const headStyle = {
    width: size * 0.35,
    height: size * 0.35,
    borderRadius: (size * 0.35) / 2,
    backgroundColor: color,
    marginTop: size * 0.05,
  };
  const bodyStyle = {
    width: size * 0.7,
    height: size * 0.35,
    borderTopLeftRadius: size * 0.35,
    borderTopRightRadius: size * 0.35,
    backgroundColor: color,
    marginTop: size * 0.05,
  };

  return (
    <View style={[styles.profileContainer, containerStyle]}>
      {/* Head */}
      <View style={headStyle} />
      {/* Body */}
      <View style={bodyStyle} />
    </View>
  );
};

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{
          title: 'Kitchenly 🍳',
        }}
      />

      <Stack.Screen
        name="DetailRecipe"
        component={DetailRecipeScreen}
        options={{
          title: 'Detail Resep',
        }}
      />

      <Stack.Screen
        name="EditRecipe"
        component={EditRecipeScreen}
        options={{
          title: 'Edit Resep',
        }}
      />
    </Stack.Navigator>
  );
}

// Moved outside AppNavigator to avoid react/no-unstable-nested-components warning
const screenOptions = ({ route }) => ({
  headerShown: false,
  tabBarStyle: styles.tabBar,
  tabBarActiveTintColor: '#F5B942',
  tabBarInactiveTintColor: '#F5D7A1',
  tabBarIcon: ({ color, size }) => {
    const iconSize = size || 24;
    if (route.name === 'Home') {
      return <HomeIcon color={color} size={iconSize} />;
    } else if (route.name === 'Tambah Resep') {
      return <AddIcon color={color} size={iconSize} />;
    } else if (route.name === 'Profil') {
      return <ProfileIcon color={color} size={iconSize} />;
    }
    return null;
  },
});

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={screenOptions}>
        <Tab.Screen
          name="Home"
          component={HomeStack}
        />

        <Tab.Screen
          name="Tambah Resep"
          component={AddRecipeScreen}
        />

        <Tab.Screen
          name="Profil"
          component={ProfileScreen}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#4A1F00',
    height: 60,
    paddingBottom: 8,
    paddingTop: 8,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  homeRoof: {
    width: 0,
    height: 0,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  homeBody: {
    marginTop: -1,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  homeDoor: {
    backgroundColor: '#4A1F00', // Matches tabbar background color
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
  },
  addCircle: {
    borderWidth: 2.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addLineHorizontal: {
    height: 2.5,
    position: 'absolute',
  },
  addLineVertical: {
    width: 2.5,
    position: 'absolute',
  },
  profileContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2.5,
    overflow: 'hidden',
  },
});
