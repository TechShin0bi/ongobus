import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Icon from '@components/common/Icon';

const BusDetailsScreen = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Icon library="ionicon" name="chevron-back" size={22} />
        <Text style={styles.headerTitle}>Bus Details</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Route Details */}
        <Card title="Route Details">
          <RouteItem time="10:00 AM" place="Dhaka (Gabtoli)" active />
          <RouteItem time="11:30 AM" place="Tangail (New Bus Stand)" />
          <RouteItem time="01:00 PM" place="Sirajganj (Hatikumrul)" active />
          <RouteItem time="02:30 PM" place="Bogura (Satmatha)" />
          <RouteItem time="04:00 PM" place="Rangpur (Modern More)" />
        </Card>

        {/* Seat Selection */}
        <Card title="Seat Selection">
          <View style={styles.legend}>
            <Legend color="#E5E7EB" label="Available" />
            <Legend color="#6366F1" label="Selected" />
            <Legend color="#CBD5E1" label="Booked" />
          </View>
          <View style={styles.legend}>
            <Icon library="ionicon" name="bus-outline" size={22} />
          </View>

          <View style={styles.seatGrid}>
            {['A', 'B', 'C', 'D'].map(row =>
              [1, 2, 3, 4].map(col => (
                <View key={`${row}${col}`} style={styles.seat}>
                  <Text>{row + col}</Text>
                </View>
              )),
            )}
          </View>
        </Card>

        {/* Boarding & Drop-off */}
        <Card title="Boarding & Drop-off Points">
          <Text style={styles.subTitle}>Boarding Points</Text>
          <Point time="10:00 AM" place="Dhaka, Gabtoli Bus Terminal" />
          <Point time="10:30 AM" place="Mirpur 10, Circle" />

          <Text style={[styles.subTitle, { marginTop: 12 }]}>
            Drop-off Points
          </Text>
          <Point time="03:45 PM" place="Rangpur, Modern More" />
          <Point time="04:00 PM" place="Rangpur, Central Bus Station" />
        </Card>

        {/* Policy */}
        <Card title="Cancellation & Refund Policy">
          <Text style={styles.policyText}>
            Tickets can be cancelled up to 4 hours before departure for a 75%
            refund. No refunds will be issued for cancellations made within 4
            hours of departure.
          </Text>

          <Text style={styles.policyText}>
            Partial cancellations are not permitted for tickets booked under
            special offers or discounts. All cancellations are subject to a
            processing fee.
          </Text>

          <Text style={styles.policyText}>
            Refunds will be processed within 5–7 business days to the original
            payment method.
          </Text>
        </Card>
      </ScrollView>

      {/* CTA */}
      <TouchableOpacity style={styles.cta}>
        <Text style={styles.ctaText}>Continue Booking</Text>
      </TouchableOpacity>
    </View>
  );
};

const Card = ({ title, children }: any) => (
  <View style={styles.card}>
    <Text style={styles.cardTitle}>{title}</Text>
    {children}
  </View>
);

const RouteItem = ({ time, place, active }: any) => (
  <View style={styles.routeItem}>
    <View style={[styles.dot, active && { backgroundColor: '#6366F1' }]} />
    <View>
      <Text style={styles.routeTime}>{time}</Text>
      <Text style={styles.routePlace}>{place}</Text>
    </View>
  </View>
);

const Point = ({ time, place }: any) => (
  <View style={styles.point}>
    <Icon library="ionicon" name="location-outline" size={18} color="#6366F1" />
    <View>
      <Text style={styles.pointTime}>{time}</Text>
      <Text style={styles.pointPlace}>{place}</Text>
    </View>
  </View>
);

const Legend = ({ color, label }: any) => (
  <View style={styles.legendItem}>
    <View style={[styles.legendBox, { backgroundColor: color }]} />
    <Text>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F6FA' },
  content: { padding: 16, paddingBottom: 120 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },

  routeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#D1D5DB',
  },
  routeTime: { fontWeight: '600' },
  routePlace: { color: '#6B7280' },

  legend: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
    backgroundColor:"red"
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendBox: {
    width: 14,
    height: 14,
    borderRadius: 4,
  },
  busIconContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginBottom: 16,
    maxWidth: "80%",
  },
  seatGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  seat: {
    width: 52,
    height: 52,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  subTitle: {
    fontWeight: '600',
    marginBottom: 8,
  },

  point: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  pointTime: { fontWeight: '600' },
  pointPlace: { color: '#6B7280' },

  policyText: {
    color: '#6B7280',
    marginBottom: 10,
    lineHeight: 20,
  },

  cta: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: '#6366F1',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  ctaText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});

export default BusDetailsScreen;
