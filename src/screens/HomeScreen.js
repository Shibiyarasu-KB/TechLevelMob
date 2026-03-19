import React, { useState, useCallback } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Linking, ActivityIndicator, SafeAreaView,
} from 'react-native';
import OrbitRing from '../components/OrbitRing';
import VideoCard from '../components/VideoCard';
import { usePlaylist } from '../hooks/usePlaylist';

const SectionLabel = ({ children }) => (
  <View style={styles.sectionRow}>
    <Text style={styles.sectionText}>{children}</Text>
    <View style={styles.sectionLine} />
  </View>
);

export default function HomeScreen() {
  const { allVideos, todayVideos, loading, error } = usePlaylist();
  const [isHovering, setIsHovering] = useState(false);
  const [allOpen, setAllOpen] = useState(false);

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
  });

  const openVideo = useCallback((videoId) => {
    Linking.openURL('https://www.youtube.com/watch?v=' + videoId);
  }, []);

  const toggleAll = useCallback(() => setAllOpen(v => !v), []);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>Growth Orbit Tracker</Text>
          <View style={styles.dateChip}><Text style={styles.dateText}>{today}</Text></View>
        </View>

        {loading ? (
          <View style={styles.loadingWrap}>
            <ActivityIndicator color="#4a7fff" size="large" />
            <Text style={styles.loadingText}>FETCHING ORBIT DATA...</Text>
          </View>
        ) : error ? (
          <Text style={styles.errText}>Error: {error}</Text>
        ) : (
          <>
            {/* Orbit Ring — tap to toggle orbit visibility */}
            <TouchableOpacity
              activeOpacity={1}
              onPressIn={() => setIsHovering(true)}
              onPressOut={() => setIsHovering(false)}
              style={{ alignItems: 'center', marginVertical: 8 }}
            >
              <OrbitRing
                todayVideos={todayVideos}
                allVideos={allVideos}
                isHovering={isHovering}
                onCenterPress={toggleAll}
                onNodePress={openVideo}
              />
            </TouchableOpacity>

            <Text style={styles.hint}>
              {isHovering
                ? (todayVideos.length > 0 ? 'Tap a node to watch · tap score to expand all' : 'No videos added today')
                : 'Hold ring to reveal orbit · tap score to expand all'}
            </Text>

            {/* Today's section */}
            <View style={{ marginTop: 8 }}>
              <SectionLabel>Today's videos ({todayVideos.length})</SectionLabel>
              {todayVideos.length === 0 ? (
                <Text style={styles.emptyText}>No videos added today yet</Text>
              ) : (
                todayVideos.map((v, i) => (
                  <VideoCard key={v.videoId} video={v} index={i + 1} onPress={() => openVideo(v.videoId)} />
                ))
              )}
            </View>

            {/* All videos section */}
            <View style={{ marginTop: 20 }}>
              <TouchableOpacity onPress={toggleAll} style={styles.sectionRow} activeOpacity={0.7}>
                <Text style={styles.sectionText}>All playlist videos ({allVideos.length})</Text>
                <View style={styles.sectionLine} />
                <Text style={[styles.sectionText, { marginLeft: 8 }]}>{allOpen ? '▴' : '▾'}</Text>
              </TouchableOpacity>

              {allOpen && allVideos.map((v, i) => (
                <VideoCard key={v.videoId} video={v} index={i + 1} onPress={() => openVideo(v.videoId)} />
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#060912' },
  scroll: { flex: 1 },
  container: { padding: 16, paddingBottom: 48 },
  header: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', flexWrap: 'wrap',
    marginBottom: 8, gap: 8,
  },
  logo: {
    fontFamily: 'SpaceMono',
    fontSize: 10, letterSpacing: 3,
    color: '#4a7fff', textTransform: 'uppercase',
  },
  dateChip: {
    borderWidth: 0.5, borderColor: 'rgba(74,127,255,0.2)',
    borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4,
  },
  dateText: { fontFamily: 'SpaceMono', fontSize: 9, color: 'rgba(74,127,255,0.55)', letterSpacing: 1 },
  loadingWrap: { alignItems: 'center', paddingVertical: 80, gap: 16 },
  loadingText: { fontFamily: 'SpaceMono', fontSize: 11, color: 'rgba(74,127,255,0.4)', letterSpacing: 2 },
  errText: { textAlign: 'center', padding: 40, color: '#ff6b6b', fontFamily: 'SpaceMono', fontSize: 11 },
  hint: {
    textAlign: 'center', fontSize: 11,
    color: 'rgba(180,200,255,0.3)',
    fontFamily: 'SpaceMono', letterSpacing: 1,
    marginBottom: 16,
  },
  sectionRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  sectionText: {
    fontFamily: 'SpaceMono', fontSize: 9,
    color: 'rgba(74,127,255,0.5)',
    textTransform: 'uppercase', letterSpacing: 2,
  },
  sectionLine: { flex: 1, height: 0.5, backgroundColor: 'rgba(74,127,255,0.12)' },
  emptyText: {
    fontSize: 11, color: 'rgba(180,200,255,0.25)',
    fontFamily: 'SpaceMono', letterSpacing: 1, paddingBottom: 12,
  },
});
