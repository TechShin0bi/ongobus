import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, FlatList } from 'react-native';
import { HomeHeader } from '@components/header/HomeHeader';
import FindBus from '@components/FindBus';
import RecentSearch from '@components/RecentSearch';
import { SearchData } from '@components/FindBus';
import SuggestedDestination from '@components/SuggestedDestination';
import { beach, city, countryside, mountain } from '@assets/index';
import { suggestedDestinations } from '@mock/destinations';
import { recent_searches } from '@mock/recent_searches';

interface RecentSearchItem extends Omit<SearchData, 'time'> {
  id: string;
  date: string;
}

export const HomeScreen = () => {
  const [recentSearches, setRecentSearches] = useState<RecentSearchItem[]>(recent_searches);

  const handleSearch = (searchData: SearchData) => {
    // In a real app, you would save this to your state/context/API
    console.log('Search initiated:', searchData);

    // Add to recent searches
    const newSearch: RecentSearchItem = {
      id: Date.now().toString(),
      from: searchData.from,
      to: searchData.to,
      date: new Date(searchData.date).toISOString().split('T')[0],
      passengers: searchData.passengers,
    };

    setRecentSearches(prev => [newSearch, ...prev].slice(0, 5)); // Keep only 5 most recent
  };

  const handleRebook = (id: string) => {
    // Handle rebook action
    console.log('Rebooking search:', id);
    // You can navigate to search results or pre-fill the search form
  };
  return (
    <View style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.container}>
        <HomeHeader />
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContent}
          showsVerticalScrollIndicator={false}
        >
          <FindBus onSearch={handleSearch} />

          <View style={styles.content}>
            <Text style={styles.welcomeText}>Welcome to OnGoBus</Text>
            <Text style={styles.subtitle}>Your next journey starts here</Text>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Searches</Text>
              <FlatList
                data={recentSearches}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <RecentSearch
                    from={item.from}
                    to={item.to}
                    date={item.date}
                    passengers={parseInt(item.passengers)}
                    onRebook={() => handleRebook(item.id)}
                  />
                )}
                contentContainerStyle={styles.recentSearchesList}
              />
            </View>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Suggested Destinations</Text>
              <View style={styles.destinationsContainer}>
                {suggestedDestinations.map((destination) => (
                  <SuggestedDestination
                    key={destination.id}
                    name={destination.name}
                    image={destination.image}
                    onPress={() => console.log('Selected:', destination.name)}
                  />
                ))}
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  recentSearchesList: {
    paddingVertical: 8,
  },
  destinationsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },

});