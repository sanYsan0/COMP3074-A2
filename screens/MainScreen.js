import React, { useState } from 'react'
import {View, Text, TextInput, Button, Alert, StyleSheet} from 'react-native'

export default function MainScreen({navigation}) {
    const [hours, setHours] = useState('')
    const [rate, setRate] = useState('')
    const [taxRate, setTaxRate] = useState('')
    const [pay, setPay] =useState(0)
    const [overtimePay, setOvertimePay] = useState(0)
    const [totalPay, setTotalPay] = useState(0)
    const [tax, setTax] = useState(0)

    function calculatePay() {
        let h = Number(hours)
        let r = Number(rate)
        let t = Number(taxRate) / 100

        if(hours === '' || rate ==='' || taxRate === '') {
            Alert.alert('Please enter all fields')
            return
        }

        if (isNaN(h) || isNaN(r) || isNaN(t)) {
            Alert.alert('PLease enter numbers only')
            return
        }
    
        if (!Number.isFinite(h) || !Number.isFinite(r) || !Number.isFinite(t)
            || h < 0 || r < 0 || t < 0 || t > 1) {
            Alert.alert('Invalid input')
            return
        }
    
        let p = 0
        let overtime = 0
    
        if (h <= 40) {
            p = h * r
        } else {
            p = 40 * r
            overtime = (h - 40) * r * 1.5
        }
    
        setPay(p)
        setOvertimePay(overtime)
        setTotalPay(p + overtime)
        setTax(p * t)
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Pay Calculator</Text>
            
            <Text>Hours Worked</Text>
            <TextInput
                style={styles.input}
                value={hours}
                onChangeText={setHours}
                keyboardType='numeric'
                placeholder='Enter hours'/>

            <Text>Hourly Rate</Text>
            <TextInput
                style={styles.input}
                value={rate}
                onChangeText={setRate}
                keyboardType='numeric'
                placeholder='Enter rate'
                />

            <Text>Tax Rate(%)</Text>
            <TextInput
                style={styles.input}
                value={taxRate}
                onChangeText={setTaxRate}
                keyboardType='numeric'
                placeholder='Enter tax rate'
                />
                <Button
                    title="Calculate"
                    onPress={calculatePay}
                />

                <Text>Pay: ${pay.toFixed(2)}</Text>
                <Text>Overtime Pay: ${overtimePay.toFixed(2)}</Text>
                <Text>Total Pay: ${totalPay.toFixed(2)}</Text>
                <Text>Tax: ${tax.toFixed(2)}</Text>
            </View>

    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F5F3ED'
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#263F36'
    },
    input: {
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 5,
        padding: 10,
        marginBottom: 15
    }
})