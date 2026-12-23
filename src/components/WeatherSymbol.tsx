import ArrowDownRight from 'lucide-react-native/icons/arrow-down-right';
import ArrowUpRight from 'lucide-react-native/icons/arrow-up-right';
import Cloud from 'lucide-react-native/icons/cloud';
import CloudDrizzle from 'lucide-react-native/icons/cloud-drizzle';
import CloudFog from 'lucide-react-native/icons/cloud-fog';
import CloudLightning from 'lucide-react-native/icons/cloud-lightning';
import CloudMoon from 'lucide-react-native/icons/cloud-moon';
import CloudRain from 'lucide-react-native/icons/cloud-rain';
import CloudSnow from 'lucide-react-native/icons/cloud-snow';
import CloudSun from 'lucide-react-native/icons/cloud-sun';
import Droplets from 'lucide-react-native/icons/droplets';
import Eye from 'lucide-react-native/icons/eye';
import Gauge from 'lucide-react-native/icons/gauge';
import MapPin from 'lucide-react-native/icons/map-pin';
import Moon from 'lucide-react-native/icons/moon';
import Navigation from 'lucide-react-native/icons/navigation';
import RefreshCw from 'lucide-react-native/icons/refresh-cw';
import Search from 'lucide-react-native/icons/search';
import Settings from 'lucide-react-native/icons/settings';
import Star from 'lucide-react-native/icons/star';
import Sun from 'lucide-react-native/icons/sun';
import Sunrise from 'lucide-react-native/icons/sunrise';
import Sunset from 'lucide-react-native/icons/sunset';
import Thermometer from 'lucide-react-native/icons/thermometer';
import Wind from 'lucide-react-native/icons/wind';
import X from 'lucide-react-native/icons/x';
import type { IconName } from '../types/weather';

type Props = {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
  fill?: string;
};

const icons = {
  sun: Sun,
  moon: Moon,
  cloudSun: CloudSun,
  cloudMoon: CloudMoon,
  cloud: Cloud,
  fog: CloudFog,
  drizzle: CloudDrizzle,
  rain: CloudRain,
  snow: CloudSnow,
  thunderstorm: CloudLightning,
  wind: Wind,
  humidity: Droplets,
  eye: Eye,
  gauge: Gauge,
  thermometer: Thermometer,
  sunrise: Sunrise,
  sunset: Sunset,
  navigation: Navigation,
  search: Search,
  settings: Settings,
  refresh: RefreshCw,
  star: Star,
  close: X,
  pin: MapPin,
  arrowUpRight: ArrowUpRight,
  arrowDownRight: ArrowDownRight,
};

export default function WeatherSymbol({ name, size = 20, color = '#85877F', strokeWidth = 1.8, fill = 'none' }: Props) {
  const Icon = icons[name];
  return <Icon size={size} color={color} strokeWidth={strokeWidth} fill={fill} />;
}
