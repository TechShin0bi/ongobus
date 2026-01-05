import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import Icon from './common/Icon';

type RecentSearchProps = {
  from: string;
  to: string;
  date: string;
  passengers: number;
  onRebook: () => void;
};

const { width } = Dimensions.get('window');

const RecentSearch: React.FC<RecentSearchProps> = ({
  from,
  to,
  date,
  passengers,
  onRebook,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.locationContainer}>
        <View style={styles.locationIcon}>
          <Icon library="material" name="location-on" size={20} color="#FF6B6B" />
        </View>
        <View style={styles.locationTexts}>
          <View style={styles.locationRow}>
            <Text style={styles.locationLabel}>From: </Text>
            <Text style={styles.locationValue} numberOfLines={1} ellipsizeMode="tail">
              {from}
            </Text>
          </View>
          <View style={styles.locationRow}>
            <Text style={styles.locationLabel}>To: </Text>
            <Text style={styles.locationValue} numberOfLines={1} ellipsizeMode="tail">
              {to}
            </Text>
          </View>
        </View>
        <View style={styles.chevronIcon}>
          <Icon library="material" name="chevron-right" size={24} color="#666" />
        </View>
      </View>

      <View style={styles.detailsContainer}>
        <View style={styles.detailItem}>
          <Icon library="material" name="calendar-today" size={16} color="#666" />
          <Text style={styles.detailText}>{date}</Text>
        </View>
        <View style={styles.detailItem}>
          <Icon library="material" name="people" size={16} color="#666" />
          <Text style={styles.detailText}>{passengers} {passengers > 1 ? 'Passengers' : 'Passenger'}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.rebookButton} onPress={onRebook}>
        <Text style={styles.rebookText}>Rebook</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width * 0.75,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  locationIcon: {
    marginRight: 12,
  },
  locationTexts: {
    flex: 1,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  locationLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    width: 50,
  },
  locationValue: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
  },
  chevronIcon: {
    marginLeft: 8,
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  rebookButton: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 16,
  },
  rebookText: {
    color: '#FF6B6B',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default RecentSearch;
