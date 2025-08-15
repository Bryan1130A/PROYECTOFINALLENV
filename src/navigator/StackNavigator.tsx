import { createStackNavigator } from '@react-navigation/stack';
import { LoginScreen } from '../screens/LoginScreen';
import { PRIMARY_COLOR } from '../commons/constants';
import { RegisterScreen } from '../screens/RegisterScreen';
import { useState } from 'react';
import { HomeScreen } from '../screens/HomeScreen/HomeScreen';

//interface para los objetos de mi arreglo users
export interface User {
    id: number;
    name: string;
    username: string;
    password: string;
    email: string;
    direction: string;
}

//arreglo con la lista de usuarios
const users: User[] = [
    { id: 1, name: 'Andy  Alquinga', username: 'aalquinga', password: '123456', email: 'aalquinga@gmail.com', direction: 'Av.Napo' },
    { id: 2, name: 'Adrian Faz', username: 'Adrianfaz', password: '654321', email: 'adrianfaz@gmail.com', direction: 'Av.Martha Bucaram' },
    { id: 3, name: 'Bryan Perarlta', username: 'bperalta', password: '654321', email: 'bperalta@gmail.com', direction: 'Av.Villaflora' }
];

const Stack = createStackNavigator();

export const StackNavigator = () => {
    //hook useState permitir gestionar el estado del arreglo de usuarios
    const [listUsers, setListUsers] = useState<User[]>(users);

    //función para agregar nuevos usuarios al arreglo (listUsers)
    const addUser = (user: User) => {
        //modificar el estado del arreglos
        setListUsers([...listUsers, user]);
    }

    return (
        <Stack.Navigator
            screenOptions={{
                cardStyle: {
                    backgroundColor: PRIMARY_COLOR
                }
            }}>
            <Stack.Screen name="Login" options={{ headerShown: false }} children={() => <LoginScreen users={listUsers} />} />
            <Stack.Screen name="Register" options={{ headerShown: false }} children={() => <RegisterScreen users={listUsers} addUser={addUser} />} />
            <Stack.Screen name="Home" options={{ headerShown: false }} component={HomeScreen}/>
        </Stack.Navigator>
    );
}