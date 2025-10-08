export enum TempleName {
  Somnath = "Somnath",
  Dwarka = "Dwarka",
  Ambaji = "Ambaji",
  Pavagadh = "Pavagadh",
}

export enum CrowdLevel {
  Low = "Low",
  Moderate = "Moderate",
  High = "High",
  Critical = "Critical",
}

export interface TempleData {
  id?: number;
  name: TempleName;
  location: string;
  image: string;
  mapCoords: { x: string; y: string };
  liveStatus: {
    crowdLevel: CrowdLevel;
    waitTime: number; // in minutes
    visitorCount: number;
    parkingSlots: number;
  };
  weather: {
    temp: number; // in Celsius
    condition: string;
    icon: React.ComponentType<{ className?: string }>;
    iconName: string;
  };
}

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}

export interface BookingDetails {
  id?: number;
  temple: TempleName;
  date: string;
  timeSlot: string;
  name: string;
  email: string;
  phone: string;
  qrCodeUrl?: string;
}