import React, { useState } from 'react'
import { Image, Modal, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native'
import { styles } from '../../../theme/appTheme';
import { Product } from '../HomeScreen';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { PRIMARY_COLOR } from '../../../commons/constants';

// interface para las propiedades
interface Props {
    visible: boolean;
    item: Product;
    setShowModal: () => void;
    updateStock: (id: number, quantity: number) => void;
    isInCart: boolean; // <- NUEVA PROP
}

export const ModalProduct = ({ visible, item, setShowModal, updateStock, isInCart }: Props) => {
    const { width } = useWindowDimensions();
    const [quantity, setQuantity] = useState<number>(1);

    const handleAddCart = () => {
        if (isInCart) return; // Evita agregar duplicados
        updateStock(item.id, quantity);
        setShowModal();
        setQuantity(1);
    }

    return (
        <Modal visible={visible} animationType='fade' transparent={true}>
            <View style={styles.containerModal}>
                <View style={{
                    ...styles.modal,
                    width: width * 0.80
                }}>
                    <View style={styles.headerModal}>
                        <Text style={styles.titleModal}>{item.name} - ${item.price.toFixed(2)}</Text>
                        <View style={styles.containerIcon}>
                            <Icon
                                name='cancel'
                                size={18}
                                color={PRIMARY_COLOR}
                                onPress={setShowModal}
                            />
                        </View>
                    </View>

                    <View style={styles.containerImageM}>
                        <Image source={{ uri: item.pathImage }} style={styles.imageModal} />
                    </View>

                    {item.stock === 0 ? (
                        <Text style={styles.textStock}>Producto Agotado</Text>
                    ) : (
                        <View>
                            <View style={styles.containerQuantity}>
                                <TouchableOpacity
                                    style={styles.buttonQuantity}
                                    onPress={() => setQuantity(quantity + 1)}
                                    disabled={quantity === item.stock}
                                >
                                    <Text style={styles.buttonQuantityText}>+</Text>
                                </TouchableOpacity>

                                <Text style={styles.textQuantity}>{quantity}</Text>

                                <TouchableOpacity
                                    style={styles.buttonQuantity}
                                    onPress={() => setQuantity(quantity - 1)}
                                    disabled={quantity === 1}
                                >
                                    <Text style={styles.buttonQuantityText}>-</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={{ alignItems: 'center' }}>
                                <Text style={styles.textQuantity}>
                                    Total: ${(item.price * quantity).toFixed(2)}
                                </Text>
                            </View>

                            <View>
                                <TouchableOpacity
                                    onPress={handleAddCart}
                                    style={[
                                        styles.buttonAddCart,
                                        isInCart && { backgroundColor: 'gray' } // deshabilita si ya está en el carrito
                                    ]}
                                    disabled={isInCart}
                                >
                                    <Text style={styles.buttonAddCartText}>
                                        {isInCart ? 'Ya en el carrito' : 'Agregar Carrito'}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}
                </View>
            </View>
        </Modal>
    );
}
