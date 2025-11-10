import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { AppState, StatusBar } from 'react-native';
import 'react-native-reanimated';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {

  const [loaded] = useFonts({
    Montserrat_Regular: require('../assets/fonts/Montserrat-Regular.ttf'),
    Montserrat_Medium: require('../assets/fonts/Montserrat-Medium.ttf'),
    Montserrat_SemiBold: require('../assets/fonts/Montserrat-SemiBold.ttf'),
    Montserrat_Bold: require('../assets/fonts/Montserrat-Bold.ttf'),
    Montserrat_ExtraBold: require('../assets/fonts/Montserrat-ExtraBold.ttf'),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
    const subscription = AppState.addEventListener("change", (_) => {
      StatusBar.setBarStyle("light-content");
    });
    return () => {
      subscription.remove();
    };
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false, animation: 'ios_from_right' }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="onboarding/onboardingScreen" options={{ gestureEnabled: false }} />
      <Stack.Screen name="auth/signinScreen" options={{ gestureEnabled: false }} />
      <Stack.Screen name="auth/signupScreen" />
      <Stack.Screen name="auth/verificationScreen" />
      <Stack.Screen name="selectSociety/selectSocietyScreen" />
      <Stack.Screen name="(tabs)" options={{ gestureEnabled: false }} />
      <Stack.Screen name="notifications/notificationsScreen" />
      <Stack.Screen name="members/membersScreen" />
      <Stack.Screen name="calling/callingScreen" />
      <Stack.Screen name="message/messageScreen" />
      <Stack.Screen name="visitors/visitorsScreen" />
      <Stack.Screen name="gatePass/gatePassScreen" options={{ animation: 'slide_from_bottom' }} />
      <Stack.Screen name="preApprovedVisitors/preApprovedVisitorsScreen" />
      <Stack.Screen name="addGuest/addGuestScreen" />
      <Stack.Screen name="addCab/addCabScreen" />
      <Stack.Screen name="addDelivery/addDeliveryScreen" />
      <Stack.Screen name="addService/addServiceScreen" />
      <Stack.Screen name="noticeboard/noticeboardScreen" />
      <Stack.Screen name="payments/paymentsScreen" />
      <Stack.Screen name="paymentSuccessReceipt/paymentSuccessReceiptScreen" />
      <Stack.Screen name="paymentMethods/paymentMethodsScreen" />
      <Stack.Screen name="creditCard/creditCardScreen" />
      <Stack.Screen name="events/eventsScreen" />
      <Stack.Screen name="bookedAmenity/bookedAmenityScreen" />
      <Stack.Screen name="selectAmenity/selectAmenityScreen" />
      <Stack.Screen name="bookNewAmenity/bookNewAmenityScreen" />
      <Stack.Screen name="helpDesk/helpDeskScreen" />
      <Stack.Screen name="raiseComplaint/raiseComplaintScreen" />
      <Stack.Screen name="security/securityScreen" />
      <Stack.Screen name="serviceDetail/serviceDetailScreen" />
      <Stack.Screen name="comments/commentsScreen" />
      <Stack.Screen name="editProfile/editProfileScreen" />
      <Stack.Screen name="posts/postsScreen" />
      <Stack.Screen name="createPost/createPostScreen" />
      <Stack.Screen name="houseHolds/houseHoldsScreen" />
      <Stack.Screen name="addFamilyMember/addFamilyMemberScreen" />
      <Stack.Screen name="addHelper/addHelperScreen" />
      <Stack.Screen name="addVehicle/addVehicleScreen" />
      <Stack.Screen name="privacyPolicy/privacyPolicyScreen" />
      <Stack.Screen name="termsAndCondition/termsAndConditionScreen" />
      <Stack.Screen name="support/supportScreen" />
    </Stack>
  );
}
