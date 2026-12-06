import React from 'react'
import {View, Text, StyleSheet, Button} from 'react-native'

export default function AboutScreen({navigation}) {
    return(
        <View style={styles.container}>

            <Text style={styles.title}>My Pay</Text>
            <Text style={styles.subtitle}>About the Developer</Text>

            <View style={styles.card}>
                <Text style={styles.label}>Name</Text>
                <Text style={styles.info}>Sanyoung Yoon</Text>

                <Text style={styles.label}>Student ID</Text>
                <Text style={styles.info}>101503234</Text>

                <Text style={styles.label}>College</Text>
                <Text style={styles.info}>George Brown College</Text>
            </View>
            <Button
                title="Back to Main"
                color="#263F36"
                onPress={() => navigation.navigate('Main')}    
            />
    </View>

    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F3ED',
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        fontSize: 32,
        fontWeight:'bold',
        color: '#263F36',
        textAlign: 'center',
    },
    subtitle: {
        textAlign: 'center',
        marginBottom: 20
    },
     card: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius:15,
        marginBottom: 20,
     },
     label: {
        fontSize: 14,
        color: 'grey',
     },
     info: {
        fontSize: 20,
        marginBottom: 15,
     },
})