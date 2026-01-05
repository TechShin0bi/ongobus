import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions } from 'react-native';
import Card from './common/Card';
import Icon from './common/Icon';

type TicketProps = {
  id: string;
  from: string;
  to: string;
  date: string;
  time: string;
  agency: {
    name: string;
    logo?: any;
  };
  price: number;
  seatNumber?: string;
  handlePress?: () => void;
};

const { width } = Dimensions.get('window');
const TICKET_WIDTH = width - 32;

const Ticket: React.FC<TicketProps> = ({
  from,
  to,
  date,
  time,
  agency,
  price,
  seatNumber,
  handlePress
}) => {
  return (
    <Card style={styles.card}  onPress={handlePress}>
      {/* Ticket Header */}
      <View style={styles.header}>
        <View style={styles.agencyInfo}>
          {agency.logo && (
            <Image
              source={agency.logo}
              style={styles.logo}
              resizeMode="contain"
            />
          )}
          <Text style={styles.agencyName}>{agency.name}</Text>
        </View>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>FCFA{price.toFixed(2)}</Text>
          <Text style={styles.priceLabel}>Total</Text>
        </View>
      </View>

      {/* Ticket Content */}
      <View style={styles.content}>
        <View style={styles.routeContainer}>
          <View style={styles.location}>
            <Text style={styles.locationLabel}>From</Text>
            <Text style={styles.locationValue}>{from}</Text>
          </View>

          <View style={styles.dividerContainer}>
            <View style={styles.dottedLine} />
            <View style={styles.busIcon}>
              <Icon
                library='material'
                name="directions-bus"
                size={24}
                color="#4A90E2"
              />
            </View>
            <View style={styles.dottedLine} />
          </View>

          <View style={styles.location}>
            <Text style={styles.locationLabel}>To</Text>
            <Text style={styles.locationValue}>{to}</Text>
          </View>
        </View>

        <View style={styles.details}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Date</Text>
            <Text style={styles.detailValue}>{date}</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Time</Text>
            <Text style={styles.detailValue}>{time}</Text>
          </View>
          {seatNumber && (
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Seat</Text>
              <Text style={styles.detailValue}>{seatNumber}</Text>
            </View>
          )}
        </View>
      </View>

      {/* Ticket Footer */}
      <View style={styles.footer}>
        <Text style={styles.bookingId}>Booking #{(Math.random() * 1000000).toFixed(0)}</Text>
        <Text style={styles.status}>Confirmed</Text>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 10,
    overflow: 'hidden',
  },
  container: {
    width: TICKET_WIDTH,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  agencyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 32,
    height: 32,
    marginRight: 8,
  },
  agencyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FF6B6B',
  },
  priceLabel: {
    fontSize: 12,
    color: '#666',
  },
  content: {
    padding: 16,
  },
  routeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    width: '100%',
  },
  location: {
    flex: 1,
    minWidth: 0, // Prevents flex items from overflowing
  },
  locationLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  locationValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flexShrink: 1, // Allows text to shrink if needed
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
    minWidth: 80, // Ensures the bus icon has enough space
  },
  dottedLine: {
    height: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderStyle: 'dashed',
    flex: 1,
    maxWidth: 40, // Limits the length of the dotted lines
  },
  busIcon: {
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginHorizontal: 4,
    zIndex: 1, // Ensures the icon appears above the lines
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  detailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  bookingId: {
    fontSize: 12,
    color: '#666',
  },
  status: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4CAF50',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
});

export default Ticket;