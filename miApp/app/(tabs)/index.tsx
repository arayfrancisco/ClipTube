import { Dimensions, FlatList, StyleSheet, ViewToken } from 'react-native';
import { useRef, useState } from 'react';
import VideoCard from '../../components/VideoCard';
import { creators, videos } from '../../data/mock';
import { getCreatorById } from '../../data/mock';

const { height } = Dimensions.get('window');

export default function HomeScreen() {
  const [activeIndex, setActiveIndex] = useState(0);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index != null) {
        setActiveIndex(viewableItems[0].index);
      }
    }
  ).current;

  return (
    <FlatList
      data={videos.filter((video) => video.type === 'clip')}
      keyExtractor={(item) => item.id}
      pagingEnabled
      showsVerticalScrollIndicator={false}
      decelerationRate="fast"
      onViewableItemsChanged={onViewableItemsChanged}
      viewabilityConfig={{ itemVisiblePercentThreshold: 80 }}
      renderItem={({ item, index }) => {
        const creator = getCreatorById(item.creatorId);

        if (!creator) return null;

        return (
          <View style={{ height }}>
            <VideoCard video={item} creator={creator} />
          </View>
        );
      }}
    />
  );
}
