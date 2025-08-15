import React, { useState } from 'react';
import { Image, Text, View, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Product } from '../HomeScreen';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { PRIMARY_COLOR } from '../../../commons/constants';
import { ModalProduct } from './ModalProduct';

interface Props {
    item: Product;
    updateStock: (id: number, quantity: number) => void;
}

export const CardProduct = ({ item, updateStock }: Props) => {
    const [showModal, setShowModal] = useState<boolean>(false);

    return (
        <View style={styles.cardWrapper}>
            <TouchableOpacity style={styles.container} onPress={() => setShowModal(true)}>
                <Image source={{ uri: item.pathImage }} style={styles.image} />
                <Text style={styles.title}>{item.name}</Text>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                <View style={styles.containerIcon}>
                    <Icon
                        name='shopping-cart-checkout'
                        size={28}
                        color={PRIMARY_COLOR}
                        onPress={() => setShowModal(true)}
                    />
                </View>
            </TouchableOpacity>

            <ModalProduct
                visible={showModal}
                item={item}
                setShowModal={() => setShowModal(false)}
                updateStock={updateStock}
                isInCart={false}
            />
        </View>
    );
};

const { width } = Dimensions.get('window');
const cardWidth = (width / 2) - 20; 

const styles = StyleSheet.create({
    cardWrapper: {
        flex: 1,
        alignItems: 'center',
        marginBottom: 15,
    },
    container: {
        width: cardWidth,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 10,
        padding: 10,
        alignItems: 'center',
        elevation: 3,
    },
    title: {
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 8,
    },
    price: {
        fontSize: 13,
        color: '#555',
        marginTop: 4,
    },
    image: {
        width: 100,
        height: 100,
        borderRadius: 8,
        resizeMode: 'contain',
    },
    containerIcon: {
        marginTop: 8,
    }
});
