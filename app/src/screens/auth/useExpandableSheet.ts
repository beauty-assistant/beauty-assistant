import { useState } from 'react';
import { usePanGesture } from 'react-native-gesture-handler';
import { useKeyboardState } from 'react-native-keyboard-controller';
import { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

/** `surface-enter` from the Figma spec. */
const ANIMATION = { duration: 240, easing: Easing.bezier(0.2, 0, 0, 1) };
/** A swipe faster than this (points per second) counts even when it is short. */
const FLICK_VELOCITY = 500;
/** Farther than any screen: turns a limit of the gesture off. */
const UNREACHABLE = 10_000;

/**
 * A panel that follows the finger and stays either in its place or fully opened.
 * `distance` is how far up it goes when opened.
 */
export function useExpandableSheet(distance: number) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isKeyboardVisible = useKeyboardState((state) => state.isVisible);
  // 0: in its place, 1: fully opened. Not in points, so it survives a change of `distance`.
  const progress = useSharedValue(0);
  const startProgress = useSharedValue(0);

  const gesture = usePanGesture({
    // With the keyboard open a swipe scrolls the form to the fields under it.
    enabled: distance > 0 && !isKeyboardVisible,
    // Only the direction that moves the panel. The opposite one is left to the scroll.
    // Both limits are always set: a missing one would keep its previous value.
    activeOffsetY: isExpanded ? [-UNREACHABLE, 10] : [-10, UNREACHABLE],
    failOffsetY: isExpanded ? [-10, UNREACHABLE] : [-UNREACHABLE, 10],
    failOffsetX: [-20, 20],
    onActivate: () => {
      'worklet';
      startProgress.set(progress.get());
    },
    onUpdate: (event) => {
      'worklet';
      const next = startProgress.get() - event.translationY / distance;
      progress.set(Math.min(Math.max(next, 0), 1));
    },
    onDeactivate: (event) => {
      'worklet';
      const isFlick = Math.abs(event.velocityY) > FLICK_VELOCITY;
      const shouldExpand = isFlick ? event.velocityY < 0 : progress.get() > 0.5;
      progress.set(withTiming(shouldExpand ? 1 : 0, ANIMATION));
      scheduleOnRN(setIsExpanded, shouldExpand);
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -progress.get() * distance }],
  }));

  const toggle = () => {
    progress.set(withTiming(isExpanded ? 0 : 1, ANIMATION));
    setIsExpanded(!isExpanded);
  };

  return { gesture, animatedStyle, isExpanded, toggle };
}
