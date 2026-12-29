import { KeyboardAvoidingView, Platform, ScrollView, type ScrollViewProps, StyleSheet } from 'react-native';

/** Scroll view that keeps the focused input above the keyboard. */
export function KeyboardScrollView(props: ScrollViewProps) {
  return (
    // iOS adjusts the insets itself and scrolls to the input. Android needs the padding: apps are edge-to-edge.
    <KeyboardAvoidingView behavior="padding" enabled={Platform.OS === 'android'} style={styles.fill}>
      <ScrollView
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        showsVerticalScrollIndicator={false}
        {...props}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });
