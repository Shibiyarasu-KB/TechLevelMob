import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Svg, { Circle, Line, Text as SvgText, Defs, RadialGradient, Stop, G } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withRepeat,
  withTiming,
  Easing,
  useAnimatedStyle,
  interpolate,
} from 'react-native-reanimated';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const { width: SCREEN_W } = Dimensions.get('window');
const SIZE = Math.min(SCREEN_W - 32, 340);
const CX = SIZE / 2, CY = SIZE / 2;
const RR = SIZE * 0.23;
const OR = SIZE * 0.42;
const CIRCUMFERENCE = 2 * Math.PI * RR;

export default function OrbitRing({ todayVideos, allVideos, isHovering, onCenterPress, onNodePress }) {
  const score = allVideos.length > 0 ? Math.min(100, Math.round((allVideos.length / 50) * 100)) : 0;
  const orbitAngle = useSharedValue(0);
  const shimmer = useSharedValue(0);
  const pulse = useSharedValue(0);

  useEffect(() => {
    orbitAngle.value = withRepeat(
      withTiming(360, { duration: 20000, easing: Easing.linear }), -1, false
    );
    shimmer.value = withRepeat(
      withTiming(1, { duration: 3000, easing: Easing.inOut(Easing.sine) }), -1, true
    );
    pulse.value = withRepeat(
      withTiming(1, { duration: 1600, easing: Easing.inOut(Easing.sine) }), -1, true
    );
  }, []);

  const progressDash = (score / 100) * CIRCUMFERENCE;
  const progressGap = CIRCUMFERENCE - progressDash;

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: interpolate(pulse.value, [0, 1], [0.4, 1]),
  }));

  // Compute static node positions based on count (JS only for initial render)
  const nodes = todayVideos.map((v, i) => {
    const ang = ((i / todayVideos.length) * 360 * Math.PI) / 180;
    return {
      ...v,
      bx: CX + Math.cos(ang) * OR,
      by: CY + Math.sin(ang) * OR,
      side: Math.cos(ang) > 0 ? 1 : -1,
    };
  });

  return (
    <View style={{ alignItems: 'center' }}>
      <View style={{ width: SIZE, height: SIZE, position: 'relative' }}>
        <Svg width={SIZE} height={SIZE}>
          <Defs>
            <RadialGradient id="nebula" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor="#192d6e" stopOpacity="0.18" />
              <Stop offset="100%" stopColor="#060912" stopOpacity="0" />
            </RadialGradient>
          </Defs>

          {/* Nebula */}
          <Circle cx={CX} cy={CY} r={SIZE * 0.46} fill="url(#nebula)" />

          {/* Orbit dashed ring — only when hovering */}
          {isHovering && todayVideos.length > 0 && (
            <Circle
              cx={CX} cy={CY} r={OR}
              stroke="rgba(74,127,255,0.18)"
              strokeWidth={0.8}
              strokeDasharray="3 9"
              fill="none"
            />
          )}

          {/* Animated orbit nodes */}
          {isHovering && nodes.map((node, i) => (
            <G key={node.videoId}>
              <Line
                x1={CX + (node.bx - CX) / OR * RR}
                y1={CY + (node.by - CY) / OR * RR}
                x2={node.bx} y2={node.by}
                stroke="rgba(74,127,255,0.15)" strokeWidth={0.5}
              />
              <Circle cx={node.bx} cy={node.by} r={18} fill="rgba(74,127,255,0.1)" />
              <Circle
                cx={node.bx} cy={node.by} r={7}
                fill="#4a7fff" stroke="rgba(140,190,255,0.5)" strokeWidth={0.7}
                onPress={() => onNodePress(node.videoId)}
              />
              <SvgText
                x={node.bx + node.side * 12}
                y={node.by + (node.by > CY ? 16 : -12)}
                fontSize={10}
                fill="rgba(180,210,255,0.82)"
                textAnchor={node.side > 0 ? 'start' : 'end'}
              >
                {node.title.length > 22 ? node.title.slice(0, 21) + '…' : node.title}
              </SvgText>
            </G>
          ))}

          {/* Ring track */}
          <Circle
            cx={CX} cy={CY} r={RR}
            stroke="rgba(74,127,255,0.1)" strokeWidth={9} fill="none"
          />

          {/* Progress arc */}
          {score > 0 && (
            <Circle
              cx={CX} cy={CY} r={RR}
              stroke="#4a7fff"
              strokeWidth={9}
              strokeDasharray={`${progressDash} ${progressGap}`}
              strokeDashoffset={CIRCUMFERENCE / 4}
              strokeLinecap="round"
              fill="none"
            />
          )}

          {/* Inner fill */}
          <Circle cx={CX} cy={CY} r={RR - 5} fill="#0d1530" />
        </Svg>

        {/* Center text as RN Text (easier to style) */}
        <TouchableOpacity
          onPress={onCenterPress}
          style={[StyleSheet.absoluteFill, styles.centerTouch]}
          activeOpacity={0.8}
        >
          <Text style={styles.scoreText}>{score}%</Text>
          <Text style={styles.growthLabel}>GROWTH</Text>
          <Text style={styles.statsLabel}>{todayVideos.length} today · {allVideos.length} total</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  centerTouch: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreText: {
    fontFamily: 'SpaceMono',
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 2,
  },
  growthLabel: {
    fontFamily: 'SpaceMono',
    fontSize: 8,
    color: 'rgba(140,180,255,0.45)',
    letterSpacing: 2,
    marginBottom: 2,
  },
  statsLabel: {
    fontSize: 9,
    color: 'rgba(140,180,255,0.3)',
  },
});
