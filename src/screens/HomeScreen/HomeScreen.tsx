import React, { useState } from 'react';
import { FlatList, StatusBar, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { PRIMARY_COLOR, SECONDARY_COLOR } from '../../commons/constants';
import { TitleComponent } from '../../components/TitleComponent';
import { BodyComponent } from '../../components/BodyComponent';
import { CardProduct } from './components/CardProduct';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { ModalCart } from './components/ModalCart';

// Interfaces
export interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
    pathImage: string;
}

export interface Cart {
    id: number;
    name: string;
    price: number;
    quantity: number;
    total: number;
}

export const HomeScreen = () => {
    const products: Product[] = [
        { id: 1, name: 'iPhone 16 Pro max', price: 800, stock: 10, pathImage: 'https://macstore.com.pa/cdn/shop/files/IMG-14858951_c2b269e3-4410-4ed6-a8fd-2b2666a5cedf.jpg?v=1731687330' },
        { id: 2, name: 'iPhone 15 Pro Max', price: 650, stock: 0, pathImage: 'https://m.media-amazon.com/images/I/81UKVHM77GL.jpg' },
        { id: 3, name: 'iPhone 14 Pro max', price: 750, stock: 10, pathImage: 'https://www.artefacta.com/media/catalog/product/5/0/5001111068-5001111077-5001111083-5001111080_2__2_1nydm6jsjzalnu9q_1.jpg' },
        { id: 4, name: 'iPhone 13 Pro max', price: 600, stock: 4, pathImage: 'https://m.media-amazon.com/images/I/61ERgud-SbL.jpg' },
        { id: 5, name: 'iPhone 12 Pro Max', price: 500, stock: 8, pathImage: 'https://i5.walmartimages.com/seo/Walmart-Family-Mobile-Apple-iPhone-12-Pro-Max-128GB-Graphite-Prepaid-Smartphone-Locked-to-Walmart-Family-Mobile_1f6e1e62-7c1e-46d4-9ab6-711557135d6c.jpeg' },
        { id: 6, name: 'iPhone 11 Pro Max', price: 500, stock: 5, pathImage: 'https://mundotek.com.ec/wp-content/uploads/2022/09/11-pro-max-p.jpg' },
        { id: 7, name: 'Apple iPhone XS', price: 450, stock: 7, pathImage: 'https://1589077843.rsc.cdn77.org/temp/1615919634_3510610c52ff51c9bb00d78525e25f6e.jpg' },
        { id: 8, name: 'AirPods', price: 65, stock: 10, pathImage: 'https://www.apple.com/v/airpods/x/images/overview/airpods_max_orange__gln3ifz5o9ei_large.png' },
        { id: 9, name: 'AirPods 4ta Generación', price: 55, stock: 4, pathImage: 'https://lavictoria.ec/wp-content/uploads/2024/12/AIRPODS-4-MXP63AM-A-APPLE-1.jpg' },
        { id: 10, name: 'Apple Watch Ultra 2', price: 50, stock: 8, pathImage: 'https://ec.tiendasishop.com/wp-content/uploads/2024/11/Apple_Watch_Ultra_2_49mm_Natural_Titanium_Ocean_Band_Navy_PDP_Image_Position_1__COES_53aaa7b1-5ed9-40ce-9377-fbc17a518b6e.webp' }
    ];

    const [listProducts, setListProducts] = useState<Product[]>(products);
    const [cart, setCart] = useState<Cart[]>([]);
    const [showModal, setShowModal] = useState<boolean>(false);

    const updateStock = (id: number, quantity: number): void => {
        const updateProducts = listProducts.map(product =>
            product.id === id
                ? { ...product, stock: product.stock - quantity }
                : product
        );
        setListProducts(updateProducts);
        addProduct(id, quantity);
    };

    const addProduct = (id: number, quantity: number): void => {
        const product = listProducts.find(product => product.id === id);
        if (!product) return;

        const exists = cart.find(item => item.id === id);

        if (exists) {
            // Si ya existe, actualiza cantidad y total
            const updatedCart = cart.map(item =>
                item.id === id
                    ? {
                        ...item,
                        quantity: item.quantity + quantity,
                        total: (item.quantity + quantity) * item.price
                    }
                    : item
            );
            setCart(updatedCart);
        } else {
            const newProductCart: Cart = {
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: quantity,
                total: product.price * quantity,
            };
            setCart([...cart, newProductCart]);
        }
    };

    const handleBuy = () => {
        setCart([]);
        setShowModal(false);
    };

    return (
        <View style={{ flex: 1 }}>
            <StatusBar backgroundColor="black" />
            <View style={styles.headerHome}>
                <TitleComponent title="Productos" />
            </View>

            <BodyComponent>
                <FlatList
                    data={listProducts}
                    renderItem={({ item }) => (
                        <CardProduct item={item} updateStock={updateStock} />
                    )}
                    keyExtractor={item => item.id.toString()}
                />
            </BodyComponent>

            {/* 🛒 Botón flotante del carrito */}
            {cart.length > 0 && (
                <TouchableOpacity
                    style={styles.floatingCartIcon}
                    onPress={() => setShowModal(!showModal)}
                >
                    <Text style={styles.textIconCart}>{cart.length}</Text>
                    <Icon name="shopping-cart" size={24} color={SECONDARY_COLOR} />
                </TouchableOpacity>
            )}

            <ModalCart
                visible={showModal}
                setShowModal={() => setShowModal(!showModal)}
                cart={cart}
                onBuy={handleBuy} // Nuevo botón comprar
            />
        </View>
    );
};

const styles = StyleSheet.create({
    headerHome: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10
    },
    floatingCartIcon: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: PRIMARY_COLOR,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 25,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    textIconCart: {
        backgroundColor: SECONDARY_COLOR,
        paddingHorizontal: 5,
        borderRadius: 25,
        fontWeight: 'bold',
        fontSize: 13,
        marginRight: 5,
        color: PRIMARY_COLOR,
    },
});
