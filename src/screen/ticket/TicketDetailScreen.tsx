import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

type RootStackParamList = {
    // Add other screen params here if needed
    // Example:
    // Home: undefined;
    // TicketDetail: { ticketId: string };
};
import Icon from '@components/common/Icon';
import { IconButton } from '@components/common/IconButton';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Card from '@components/common/Card';

interface Ticket {
    id: string;
    bookingRef: string;
    from: string;
    to: string;
    departureTime: string;
    arrivalTime: string;
    duration: string;
    busType: string;
    seatNumber: string;
    price: number;
    date: string;
}

interface TimeRemaining {
    hours: number;
    minutes: number;
    seconds: number;
    status: string;
    statusColor: string;
}

// Mock ticket data
const mockTicket: Ticket = {
    id: 'tkt-12345',
    bookingRef: 'ONGO' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0'),
    from: 'New York',
    to: 'Boston',
    departureTime: '08:00 AM',
    arrivalTime: '12:30 PM',
    duration: '4h 30m',
    busType: 'Luxury',
    seatNumber: '12A',
    price: 49.99,
    date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0] // 3 days from now
};

const TicketDetailScreen = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const ticket: Ticket = mockTicket;

    const [timeRemaining, setTimeRemaining] = React.useState<TimeRemaining>({
        hours: 0,
        minutes: 0,
        seconds: 0,
        status: 'On Time',
        statusColor: '#4CAF50' // green
    });

    const formatDate = (dateString: string) => {
        const options: Intl.DateTimeFormatOptions = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long'
        };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const calculateTimeRemaining = () => {
        try {
            const now = new Date();

            // Parse departure time (08:00 AM)
            const [time, period] = ticket.departureTime.split(' ');
            let [hours, minutes] = time.split(':').map(Number);

            if (period === 'PM' && hours < 12) hours += 12;
            if (period === 'AM' && hours === 12) hours = 0;

            // Create departure date USING ticket.date
            const departure = new Date(ticket.date);
            departure.setHours(hours, minutes, 0, 0);

            const diff = departure.getTime() - now.getTime();

            let status = 'On Time';
            let statusColor = '#4CAF50';

            if (diff <= 0) {
                status = 'Missed';
                statusColor = '#9E9E9E';
            } else if (diff <= 10 * 60 * 1000) {
                status = 'Hurry Up!';
                statusColor = '#F44336';
            } else if (diff <= 30 * 60 * 1000) {
                status = 'Warning';
                statusColor = '#FF9800';
            }

            const hoursRemaining = Math.floor(diff / (1000 * 60 * 60));
            const minutesRemaining = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const secondsRemaining = Math.floor((diff % (1000 * 60)) / 1000);

            setTimeRemaining({
                hours: Math.max(0, hoursRemaining),
                minutes: Math.max(0, minutesRemaining),
                seconds: Math.max(0, secondsRemaining),
                status,
                statusColor,
            });
        } catch (error) {
            console.error('Error calculating time remaining:', error);
        }
    };

    useEffect(() => {
        const timer = setInterval(calculateTimeRemaining, 1000);
        calculateTimeRemaining();
        return () => clearInterval(timer);
    }, [ticket.departureTime, ticket.date]);

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <IconButton
                    icon={
                        <Icon
                            library='ionicon'
                            name="chevron-back"
                            size={24} color="#000" />
                    }
                    //   size={24}
                    onPress={() => navigation.goBack()}
                    style={styles.backButton}
                />
                <Text style={styles.headerTitle}>Ticket Details</Text>
                <View style={styles.headerIcons}>
                    <IconButton
                        icon={<Icon
                            library='ionicon'
                            name="share-outline" size={24} color="#000" />}
                        // size={24}
                        onPress={() => { }}
                        style={styles.iconButton}
                    />
                    <IconButton
                        icon={<Icon
                            library='ionicon'
                            name="download-outline"
                            size={24} color="#000" />}
                        // size={24}
                        onPress={() => { }}
                        style={styles.iconButton}
                    />
                </View>
            </View>
            <ScrollView style={styles.scrollView}>

                {/* Ticket Info */}
                <Card>
                    <View style={styles.bookingRow}>
                        <Text style={styles.bookingLabel}>Booking Reference</Text>
                        <Text style={[styles.bookingValue, { fontFamily: 'monospace' }]}>
                            {ticket.bookingRef}
                        </Text>
                    </View>
                </Card>

                <Card>
                    <View style={styles.routeContainer}>
                        <View style={styles.location}>
                            <Text style={styles.locationLabel}>From</Text>
                            <Text style={styles.locationValue}>{ticket.from}</Text>
                            <Text style={styles.time}>{ticket.departureTime}</Text>
                        </View>

                        <View style={styles.dividerContainer}>
                            <View style={styles.dottedLine} />
                            <View style={styles.busIcon}>
                                <Icon library="material" name="directions-bus" size={24} color="#4A90E2" />
                            </View>
                            <View style={styles.dottedLine} />
                        </View>

                        <View style={styles.location}>
                            <Text style={styles.locationLabel}>To</Text>
                            <Text style={styles.locationValue}>{ticket.to}</Text>
                            <Text style={styles.time}>{ticket.arrivalTime}</Text>
                        </View>
                    </View>
                </Card>

                <Card>
                    <Text style={styles.sectionTitle}>Trip Details</Text>

                    <View style={styles.detailRow}>
                        <View style={styles.detailItem}>
                            <Text style={styles.detailLabel}>Date</Text>
                            <Text style={styles.detailValue}>{formatDate(ticket.date)}</Text>
                        </View>
                        <View style={styles.detailItem}>
                            <Text style={styles.detailLabel}>Duration</Text>
                            <Text style={styles.detailValue}>{ticket.duration}</Text>
                        </View>
                    </View>

                    <View style={styles.detailRow}>
                        <View style={styles.detailItem}>
                            <Text style={styles.detailLabel}>Bus Type</Text>
                            <Text style={styles.detailValue}>{ticket.busType}</Text>
                        </View>
                        <View style={styles.detailItem}>
                            <Text style={styles.detailLabel}>Seat</Text>
                            <Text style={styles.detailValue}>{ticket.seatNumber}</Text>
                        </View>
                    </View>

                    <View style={styles.departureStatusContainer}>
                        <View
                            style={[
                                styles.departureStatusBadge,
                                { backgroundColor: timeRemaining.statusColor },
                            ]}
                        >
                            <Text style={styles.departureStatusText}>
                                {timeRemaining.status}
                            </Text>
                        </View>

                        <Text style={styles.departureTimeText}>
                            {`${timeRemaining.hours.toString().padStart(2, '0')}:${timeRemaining.minutes
                                .toString()
                                .padStart(2, '0')}:${timeRemaining.seconds
                                    .toString()
                                    .padStart(2, '0')}`}
                        </Text>
                    </View>
                </Card>

                <Card>
                    <Text style={styles.sectionTitle}>Passenger Information</Text>

                    <Text style={styles.passengerName}>John Doe</Text>
                    <Text style={styles.passengerEmail}>john.doe@example.com</Text>
                    <Text style={styles.passengerPhone}>+1 234 567 890</Text>
                </Card>


                <Card>
                    <Text style={styles.sectionTitle}>Booking Information</Text>

                    <View style={styles.bookingRow}>
                        <Text style={styles.bookingLabel}>Booking ID</Text>
                        <Text style={styles.bookingValue}>#{ticket.id}</Text>
                    </View>

                    <View style={styles.bookingRow}>
                        <Text style={styles.bookingLabel}>Status</Text>
                        <View style={[styles.statusBadge, { backgroundColor: '#4CAF50' }]}>
                            <Text style={styles.statusText}>Confirmed</Text>
                        </View>
                    </View>

                    <View style={styles.bookingRow}>
                        <Text style={styles.bookingLabel}>Total Paid</Text>
                        <Text style={styles.price}>${ticket.price.toFixed(2)}</Text>
                    </View>
                </Card>

                <Card>
                    <View style={styles.actionsContainer}>
                        {/* Share */}
                        <View style={styles.actionItem}>
                            <IconButton
                                icon={
                                    <Icon
                                        library="ionicon"
                                        name="share-outline"
                                        size={24}
                                        color="#4A90E2"
                                    />
                                }
                                onPress={() => { }}
                            />
                            <Text style={styles.actionLabel}>Share</Text>
                        </View>

                        {/* Download */}
                        <View style={styles.actionItem}>
                            <IconButton
                                icon={
                                    <Icon
                                        library="ionicon"
                                        name="download-outline"
                                        size={24}
                                        color="#4A90E2"
                                    />
                                }
                                onPress={() => { }}
                            />
                            <Text style={styles.actionLabel}>Download</Text>
                        </View>

                        {/* Add to Calendar */}
                        <View style={styles.actionItem}>
                            <IconButton
                                icon={
                                    <Icon
                                        library="ionicon"
                                        name="calendar-outline"
                                        size={24}
                                        color="#4A90E2"
                                    />
                                }
                                onPress={() => { }}
                            />
                            <Text style={styles.actionLabel}>Calendar</Text>
                        </View>
                    </View>
                </Card>



            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollView: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
        elevation: 2,
    },
    backButton: {
        margin: 0,
    },
    headerIcons: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconButton: {
        margin: 0,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#000',
        flex: 1,
        textAlign: 'center',
        marginHorizontal: 8,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 8,
        margin: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    routeContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
        paddingBottom: 24,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    location: {
        flex: 1,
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
        marginBottom: 4,
    },
    time: {
        fontSize: 14,
        color: '#666',
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 8,
        minWidth: 80,
    },
    dottedLine: {
        height: 1,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderStyle: 'dashed',
        flex: 1,
        maxWidth: 40,
    },
    busIcon: {
        backgroundColor: '#fff',
        padding: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        marginHorizontal: 4,
        zIndex: 1,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 16,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    detailItem: {
        flex: 1,
    },
    detailLabel: {
        fontSize: 12,
        color: '#666',
        marginBottom: 4,
    },
    detailValue: {
        fontSize: 14,
        color: '#333',
        fontWeight: '500',
    },
    departureStatusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        justifyContent: 'space-between',
    },
    departureStatusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    departureStatusText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
    departureTimeText: {
        fontSize: 24,
        fontWeight: '700',
        fontFamily: 'monospace',
        color: '#333',
    },
    passengerInfo: {
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        padding: 16,
    },
    passengerName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    passengerEmail: {
        fontSize: 14,
        color: '#666',
        marginBottom: 2,
    },
    passengerPhone: {
        fontSize: 14,
        color: '#666',
    },
    bookingInfo: {
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        padding: 16,
    },
    bookingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    bookingLabel: {
        fontSize: 14,
        color: '#666',
    },
    bookingValue: {
        fontSize: 14,
        color: '#333',
        fontWeight: '500',
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusText: {
        fontSize: 12,
        color: '#fff',
        fontWeight: '600',
    },
    price: {
        fontSize: 16,
        fontWeight: '700',
        color: '#4CAF50',
    },
    helpSection: {
        marginTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        paddingTop: 16,
    },
    helpItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    helpText: {
        fontSize: 14,
        color: '#666',
        marginLeft: 12,
    },
    actionsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingVertical: 8,
    },

    actionItem: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
    },

    actionLabel: {
        marginTop: 6,
        fontSize: 12,
        color: '#555',
        fontWeight: '500',
    },


});

export default TicketDetailScreen;
