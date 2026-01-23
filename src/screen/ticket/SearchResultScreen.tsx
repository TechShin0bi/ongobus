import Icon from '@components/common/Icon';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// --- Types ---

interface Ticket {
  id: string;
  companyName: string;
  logoIcon: string; // Using icon instead of image for demo simplicity
  price: number;
  seatsLeft: number;
  departureTime: string;
  departureCode: string;
  arrivalTime: string;
  arrivalCode: string;
  duration: string;
  amenities: string[];
  color: string; // Brand color for logo background
}

// --- Mock Data (Based on your image) ---

const TICKETS_DATA: Ticket[] = [
  {
    id: '1',
    companyName: 'SwiftBus Express',
    logoIcon: 'bus',
    price: 25.0,
    seatsLeft: 7,
    departureTime: '08:30 AM',
    departureCode: 'NY',
    arrivalTime: '11:45 AM',
    arrivalCode: 'CH',
    duration: '3h 15m',
    amenities: ['AC', 'Wi-Fi'],
    color: '#87CEEB',
  },
  {
    id: '2',
    companyName: 'GreenLine Travel',
    logoIcon: 'leaf',
    price: 32.5,
    seatsLeft: 3,
    departureTime: '09:00 AM',
    departureCode: 'LA',
    arrivalTime: '01:00 PM',
    arrivalCode: 'SF',
    duration: '4h 00m',
    amenities: ['Non-AC', 'Charging'],
    color: '#90EE90',
  },
  {
    id: '3',
    companyName: 'CityLink Buses',
    logoIcon: 'bus-side',
    price: 28.0,
    seatsLeft: 12,
    departureTime: '10:15 AM',
    departureCode: 'PH',
    arrivalTime: '02:30 PM',
    arrivalCode: 'AT',
    duration: '4h 15m',
    amenities: ['AC', 'Sleeper', 'Wi-Fi'],
    color: '#D3D3D3',
  },
  {
    id: '4',
    companyName: 'Horizon Journeys',
    logoIcon: 'weather-sunset',
    price: 35.0,
    seatsLeft: 1,
    departureTime: '06:00 PM',
    departureCode: 'DA',
    arrivalTime: '10:30 PM',
    arrivalCode: 'HO',
    duration: '4h 30m',
    amenities: ['AC', 'Charging'],
    color: '#4682B4',
  },
  {
    id: '5',
    companyName: 'Coastal Coaches',
    logoIcon: 'waves',
    price: 29.99,
    seatsLeft: 8,
    departureTime: '07:45 AM',
    departureCode: 'SF',
    arrivalTime: '12:00 PM',
    arrivalCode: 'SJ',
    duration: '4h 15m',
    amenities: ['Non-AC', 'Wi-Fi'],
    color: '#E0FFFF',
  },
];

const FILTERS = ['Filters', 'Cheapest', 'Fastest', 'Earliest'];

// --- Helper Components ---

const AmenityBadge = ({ type }: { type: string }) => {
  let iconName = 'help-circle-outline';

  switch (type) {
    case 'AC':
      iconName = 'snowflake';
      break;
    case 'Non-AC':
      iconName = 'fan';
      break;
    case 'Wi-Fi':
      iconName = 'wifi';
      break;
    case 'Charging':
      iconName = 'power-plug';
      break;
    case 'Sleeper':
      iconName = 'bed';
      break;
  }

  return (
    <View style={styles.amenityBadge}>
      <Icon library="material" name={iconName} size={14} color="#555" />
      <Text style={styles.amenityText}>{type}</Text>
    </View>
  );
};

// --- Main Component ---

const SearchResultScreen = () => {
  const [activeFilter, setActiveFilter] = useState('Cheapest');

  const renderFilter = (item: string) => {
    const isActive = item === activeFilter;
    const isFilterIcon = item === 'Filters';

    return (
      <TouchableOpacity
        style={[
          styles.filterChip,
          isActive && styles.filterChipActive,
          isFilterIcon && styles.filterIconBtn,
        ]}
        onPress={() => setActiveFilter(item)}
      >
        {isFilterIcon && (
          <Icon
            library="feather"
            name="filter"
            size={18}
            color="#333"
            style={{ marginRight: 4 }}
          />
        )}
        {item !== 'Filters' && isActive && (
          <Icon
            library="material"
            name="sort"
            size={16}
            color="#6C63FF"
            style={{ marginRight: 4 }}
          />
        )}
        <Text style={[styles.filterText, isActive && styles.filterTextActive]}>
          {item}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderTicketItem = ({ item }: { item: Ticket }) => {
    return (
      <View style={styles.card}>
        {/* Header: Logo, Name, Price, Seats */}
        <View style={styles.cardHeader}>
          <View style={styles.companyInfo}>
            <View
              style={[
                styles.logoContainer,
                { backgroundColor: item.color + '40' },
              ]}
            >
              {/* Using icon instead of Image for portability */}
              <Icon
                library="feather"
                name={item.logoIcon}
                size={24}
                color="#333"
              />
            </View>
            <Text style={styles.companyName}>{item.companyName}</Text>
          </View>

          <View style={styles.priceContainer}>
            <Text style={styles.price}>${item.price.toFixed(2)}</Text>
            <View
              style={[
                styles.seatsBadge,
                item.seatsLeft < 5
                  ? styles.seatsBadgeCritical
                  : styles.seatsBadgeNormal,
              ]}
            >
              <Text style={styles.seatsText}>{item.seatsLeft} Seats Left</Text>
            </View>
          </View>
        </View>

        {/* Timeline Section */}
        <View style={styles.timelineContainer}>
          <View>
            <Text style={styles.timeText}>{item.departureTime}</Text>
            <Text style={styles.locationCode}>{item.departureCode}</Text>
          </View>

          <View style={styles.durationContainer}>
            <View style={styles.line} />
            <View style={styles.dot} />
            <Text style={styles.durationText}>{item.duration}</Text>
          </View>

          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.timeText}>{item.arrivalTime}</Text>
            <Text style={styles.locationCode}>{item.arrivalCode}</Text>
          </View>
        </View>

        {/* Footer: Amenities */}
        <View style={styles.amenitiesContainer}>
          {item.amenities.map((amenity, index) => (
            <AmenityBadge key={index} type={amenity} />
          ))}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F6FA" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Icon library="material" name="chevron-left" size={30} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Search Result</Text>
        <View style={{ width: 30 }} />
      </View>

      {/* Filters */}
      <View style={styles.filterContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          {FILTERS.map((filter, index) => (
            <View key={index} style={{ marginRight: 10 }}>
              {renderFilter(filter)}
            </View>
          ))}
        </ScrollView>
      </View>

      {/* List */}
      <FlatList
        data={TICKETS_DATA}
        renderItem={renderTicketItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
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
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#101828',
  },
  // Filters
  filterContainer: {
    backgroundColor: '#fff',
    paddingBottom: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
    zIndex: 10,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    backgroundColor: '#fff',
  },
  filterIconBtn: {
    paddingHorizontal: 12,
  },
  filterChipActive: {
    backgroundColor: '#EEF4FF',
    borderColor: '#6C63FF',
  },
  filterText: {
    fontSize: 14,
    color: '#344054',
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#6C63FF',
    fontWeight: '600',
  },
  // Card
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  companyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  companyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#101828',
    maxWidth: 120,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#5C61F4', // Brand Blue/Purple
    marginBottom: 4,
  },
  seatsBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  seatsBadgeNormal: {
    backgroundColor: '#6C63FF',
  },
  seatsBadgeCritical: {
    backgroundColor: '#D92D20', // Red for low seats
  },
  seatsText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  // Timeline
  timelineContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  timeText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 4,
  },
  locationCode: {
    fontSize: 12,
    color: '#667085',
    textTransform: 'uppercase',
  },
  durationContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
  },
  line: {
    width: '100%',
    height: 1,
    backgroundColor: '#D0D5DD',
    position: 'absolute',
    top: 10, // vertical centerish
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D0D5DD',
    position: 'absolute',
    top: 6.5,
  },
  durationText: {
    marginTop: 24, // Push text below the line
    fontSize: 12,
    color: '#667085',
  },
  // Amenities
  amenitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderTopWidth: 1,
    borderTopColor: '#F2F4F7',
    paddingTop: 12,
  },
  amenityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 4,
  },
  amenityText: {
    fontSize: 12,
    color: '#344054',
    marginLeft: 4,
  },
});

export default SearchResultScreen;
