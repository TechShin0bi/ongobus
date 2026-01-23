import Icon from '@components/common/Icon';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// --- Types ---

interface Passenger {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: 'Adult' | 'Child';
}

interface PriceItem {
  label: string;
  amount: number;
  isDiscount?: boolean;
}

interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
}

// --- Mock Data ---

const PASSENGERS: Passenger[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '254712345678',
    type: 'Adult',
  },
  {
    id: '2',
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    phone: '254787654321',
    type: 'Child',
  },
];

const SELECTED_SEATS = ['A1', 'A2'];

const PRICE_BREAKDOWN: PriceItem[] = [
  { label: 'Base Fare', amount: 120.0 },
  { label: 'Taxes & GST', amount: 18.0 },
  { label: 'Booking Fees', amount: 5.0 },
  { label: 'Discount', amount: 10.0, isDiscount: true },
];

const PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'mpesa', name: 'Mobile Money (M-Pesa)', icon: 'cellphone' },
  { id: 'card', name: 'Credit/Debit Card', icon: 'credit-card-outline' },
  { id: 'paypal', name: 'Digital Wallet (Paypal)', icon: 'wallet-outline' },
];

// --- Components ---

const BookingPaymentScreen = () => {
  const [selectedMethod, setSelectedMethod] = useState<string>('mpesa');

  // Calculate Total
  const calculateTotal = () => {
    return PRICE_BREAKDOWN.reduce((acc, item) => {
      return item.isDiscount ? acc - item.amount : acc + item.amount;
    }, 0);
  };

  const renderPassengerCard = (passenger: Passenger, index: number) => (
    <View key={passenger.id} style={styles.passengerCard}>
      <View style={styles.passengerHeader}>
        <Text style={styles.passengerTitle}>Passenger {index + 1}</Text>
        <TouchableOpacity>
          <Icon
            library="material"
            name="pencil-outline"
            size={20}
            color="#5C61F4"
          />
        </TouchableOpacity>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoText}>{passenger.name}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.infoText}>{passenger.email}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.infoText}>{passenger.phone}</Text>
      </View>

      <View style={styles.typeBadge}>
        <Text style={styles.typeText}>{passenger.type}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Icon library="material" name="chevron-left" size={30} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Booking & Payment</Text>
        <View style={{ width: 30 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Passenger Details Section */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Passenger Details</Text>
            <TouchableOpacity>
              <Icon library="material" name="plus" size={24} color="#5C61F4" />
            </TouchableOpacity>
          </View>

          {PASSENGERS.map((p, index) => renderPassengerCard(p, index))}
        </View>

        {/* 2. Selected Seats Section */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Selected Seats</Text>
          <View style={styles.seatsContainer}>
            {SELECTED_SEATS.map(seat => (
              <View key={seat} style={styles.seatChip}>
                <Text style={styles.seatText}>{seat}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 3. Price Breakdown Section */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Price Breakdown</Text>
          <View style={styles.priceContainer}>
            {PRICE_BREAKDOWN.map((item, index) => (
              <View key={index} style={styles.priceRow}>
                <Text style={styles.priceLabel}>{item.label}</Text>
                <Text
                  style={[
                    styles.priceValue,
                    item.isDiscount && styles.discountText,
                  ]}
                >
                  {item.isDiscount ? '-' : ''}${item.amount.toFixed(2)}
                </Text>
              </View>
            ))}
            <View style={styles.divider} />
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Payable</Text>
              <Text style={styles.totalValue}>
                ${calculateTotal().toFixed(2)}
              </Text>
            </View>
          </View>
        </View>

        {/* 4. Payment Method Section */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.paymentList}>
            {PAYMENT_METHODS.map(method => {
              const isSelected = selectedMethod === method.id;
              return (
                <TouchableOpacity
                  key={method.id}
                  style={[
                    styles.paymentOption,
                    isSelected && styles.paymentOptionSelected,
                  ]}
                  onPress={() => setSelectedMethod(method.id)}
                >
                  <View style={styles.paymentLeft}>
                    <Icon
                      library="material"
                      name={method.icon}
                      size={24}
                      color="#555"
                    />
                    <Text style={styles.paymentText}>{method.name}</Text>
                  </View>
                  <View style={styles.secureBadge}>
                    <Icon
                      library="material"
                      name="shield-check-outline"
                      size={16}
                      color="#333"
                    />
                    <Text style={styles.secureText}>Secure</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Footer Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.payButton}>
          <Text style={styles.payButtonText}>Pay Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#F2F4F7',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#101828',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 20,
  },
  // Cards General
  sectionCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 12,
  },
  // Passenger Details
  passengerCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EAECF0',
  },
  passengerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  passengerTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#344054',
  },
  infoRow: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#F2F4F7',
  },
  infoText: {
    fontSize: 14,
    color: '#101828',
  },
  typeBadge: {
    backgroundColor: '#F2F4F7',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  typeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#344054',
  },
  // Seats
  seatsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  seatChip: {
    backgroundColor: '#EEF4FF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
  },
  seatText: {
    color: '#5C61F4',
    fontWeight: '600',
    fontSize: 14,
  },
  // Price Breakdown
  priceContainer: {
    marginTop: 4,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  priceLabel: {
    fontSize: 14,
    color: '#475467',
  },
  priceValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#101828',
  },
  discountText: {
    color: '#D92D20', // Red
  },
  divider: {
    height: 1,
    backgroundColor: '#EAECF0',
    marginVertical: 12,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#101828',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#101828',
  },
  // Payment Methods
  paymentList: {
    marginTop: 4,
  },
  paymentOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: '#EAECF0',
    borderRadius: 12,
    marginBottom: 12,
  },
  paymentOptionSelected: {
    borderColor: '#5C61F4',
    backgroundColor: '#F5F6FF',
  },
  paymentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#344054',
    marginLeft: 12,
  },
  secureBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  secureText: {
    fontSize: 12,
    color: '#667085',
    marginLeft: 4,
  },
  // Footer
  footer: {
    backgroundColor: '#fff',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#F2F4F7',
  },
  payButton: {
    backgroundColor: '#5C61F4',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#5C61F4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  payButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default BookingPaymentScreen;
