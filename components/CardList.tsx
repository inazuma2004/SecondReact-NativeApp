import React from 'react';
import {View, FlatList, StyleSheet} from 'react-native';
import CardItem from './CardItem';
import cards from '../data/cards.json';

interface Card {
  id: string;
  title: string;
  description: string;
  image: string;
}

export function CardList(): React.JSX.Element {
  const renderItem = ({item}: {item: Card}) => (
    <CardItem
      title={item.title}
      description={item.description}
      image={item.image}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cards}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{padding: 16}}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});