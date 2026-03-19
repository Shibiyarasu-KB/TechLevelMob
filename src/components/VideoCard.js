import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { TODAY } from '../config';

export default function VideoCard({ video, index, onPress }) {
  const isToday = video.addedDate === TODAY;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <Text style={styles.num}>{String(index).padStart(2, '0')}</Text>

      {video.thumb ? (
        <Image source={{ uri: video.thumb }} style={styles.thumb} />
      ) : (
        <View style={[styles.thumb, styles.thumbPh]} />
      )}

      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>{video.title}</Text>
          {isToday && <View style={styles.badge}><Text style={styles.badgeText}>TODAY</Text></View>}
        </View>
        <View style={styles.meta}>
          <Text style={styles.channel} numberOfLines={1}>{video.channel}</Text>
          <Text style={styles.date}>{video.addedDate}</Text>
        </View>
      </View>

      <Text style={styles.arrow}>↗</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 9,
    borderWidth: 0.5,
    borderColor: 'rgba(74,127,255,0.1)',
    backgroundColor: 'rgba(255,255,255,0.025)',
    marginBottom: 8,
  },
  num: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
    color: 'rgba(74,127,255,0.4)',
    width: 20,
  },
  thumb: {
    width: 62, height: 35,
    borderRadius: 5,
    flexShrink: 0,
    borderWidth: 0.5,
    borderColor: 'rgba(74,127,255,0.1)',
  },
  thumbPh: { backgroundColor: 'rgba(74,127,255,0.07)' },
  info: { flex: 1, minWidth: 0 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  title: {
    fontSize: 13,
    color: '#ccd8ff',
    flex: 1,
  },
  badge: {
    backgroundColor: 'rgba(74,127,255,0.15)',
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 2,
    flexShrink: 0,
  },
  badgeText: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: '#6a9fff',
    letterSpacing: 1,
  },
  meta: { flexDirection: 'row', gap: 10, marginTop: 2 },
  channel: { fontSize: 11, color: 'rgba(180,200,255,0.35)', flex: 1 },
  date: { fontFamily: 'SpaceMono', fontSize: 10, color: 'rgba(180,200,255,0.25)' },
  arrow: { fontSize: 12, color: 'rgba(74,127,255,0.45)' },
});
