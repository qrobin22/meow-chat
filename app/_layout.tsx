import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="search"
          options={{
            headerShown: true,
            headerTitle: '搜索',
            headerBackTitle: '返回',
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="scan"
          options={{
            headerShown: true,
            headerTitle: '拍照识猫',
            headerBackTitle: '返回',
            presentation: 'modal',
            animation: 'slide_from_bottom',
          }}
        />
        <Stack.Screen
          name="scan-result"
          options={{
            headerShown: true,
            headerTitle: '识别结果',
            headerBackTitle: '返回',
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="post/[id]"
          options={{
            headerShown: true,
            headerTitle: '详情',
            headerBackTitle: '返回',
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="create"
          options={{
            headerShown: true,
            headerTitle: '发布',
            presentation: 'modal',
            animation: 'slide_from_bottom',
          }}
        />
        <Stack.Screen
          name="profile"
          options={{
            headerShown: true,
            headerTitle: '我的',
            presentation: 'card',
          }}
        />
      </Stack>
    </>
  );
}
