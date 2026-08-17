import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AnalyzingScreen } from '../features/analysis/AnalyzingScreen';
import { HomeScreen } from '../features/home/HomeScreen';
import { OnboardingScreen } from '../features/onboarding/OnboardingScreen';
import { ChoosePhotosScreen } from '../features/photo-selection/ChoosePhotosScreen';
import { ReviewOthersScreen } from '../features/results/ReviewOthersScreen';
import { TournamentResultsScreen } from '../features/results/TournamentResultsScreen';
import { GoalSelectionScreen } from '../features/tournament/GoalSelectionScreen';
import { PhotoBattleScreen } from '../features/tournament/PhotoBattleScreen';
import { TournamentPreviewScreen } from '../features/tournament/TournamentPreviewScreen';
import { colors, fonts } from '../constants/theme';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Onboarding"
      screenOptions={{
        contentStyle: { backgroundColor: colors.cream },
        headerShadowVisible: false,
        headerStyle: { backgroundColor: colors.cream },
        headerTintColor: colors.plum,
        headerTitleStyle: { fontFamily: fonts.pixel, fontSize: 11 },
        headerBackButtonDisplayMode: 'minimal',
      }}
    >
      <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="ChoosePhotos" component={ChoosePhotosScreen} options={{ title: 'Choose Photos' }} />
      <Stack.Screen name="Analyzing" component={AnalyzingScreen} options={{ title: 'Organizing' }} />
      <Stack.Screen
        name="TournamentPreview"
        component={TournamentPreviewScreen}
        options={{ title: 'Tournament Preview' }}
      />
      <Stack.Screen name="GoalSelection" component={GoalSelectionScreen} options={{ title: 'Choose a Goal' }} />
      <Stack.Screen name="PhotoBattle" component={PhotoBattleScreen} options={{ title: 'Photo Battle' }} />
      <Stack.Screen
        name="TournamentResults"
        component={TournamentResultsScreen}
        options={{ title: 'Tournament Results', headerBackVisible: false }}
      />
      <Stack.Screen name="ReviewOthers" component={ReviewOthersScreen} options={{ title: 'Review Others' }} />
    </Stack.Navigator>
  );
}
