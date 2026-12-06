import { MessProvider, useMess } from './context/MessContext';
import { AttendanceScreen } from './screens/AttendanceScreen';
import { ComplaintScreen } from './screens/ComplaintScreen';
import { FeedbackScreen } from './screens/FeedbackScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LoginScreen } from './screens/LoginScreen';
import { MealBookingScreen } from './screens/MealBookingScreen';
import { MenuScreen } from './screens/MenuScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { PaymentScreen } from './screens/PaymentScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { RegistrationScreen } from './screens/RegistrationScreen';
import { SplashScreen } from './screens/SplashScreen';

function ScreenRouter() {
  const { currentRoute } = useMess();

  switch (currentRoute) {
    case 'splash':
      return <SplashScreen />;
    case 'login':
      return <LoginScreen />;
    case 'register':
      return <RegistrationScreen />;
    case 'home':
      return <HomeScreen />;
    case 'menu':
      return <MenuScreen />;
    case 'booking':
      return <MealBookingScreen />;
    case 'payment':
      return <PaymentScreen />;
    case 'attendance':
      return <AttendanceScreen />;
    case 'notifications':
      return <NotificationsScreen />;
    case 'profile':
      return <ProfileScreen />;
    case 'feedback':
      return <FeedbackScreen />;
    case 'complaint':
      return <ComplaintScreen />;
    default:
      return <SplashScreen />;
  }
}

export default function App() {
  return (
    <MessProvider>
      <ScreenRouter />
    </MessProvider>
  );
}
