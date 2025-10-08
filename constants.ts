import type { ChatMessage } from './types';
import { CrowdLevel } from './types';

export const CROWD_LEVEL_COLORS: Record<CrowdLevel, string> = {
  [CrowdLevel.Low]: "bg-green-500",
  [CrowdLevel.Moderate]: "bg-yellow-500",
  [CrowdLevel.High]: "bg-orange-500",
  [CrowdLevel.Critical]: "bg-red-500",
};

export const CROWD_LEVEL_TEXT_COLORS: Record<CrowdLevel, string> = {
    [CrowdLevel.Low]: "text-green-500",
    [CrowdLevel.Moderate]: "text-yellow-500",
    [CrowdLevel.High]: "text-orange-500",
    [CrowdLevel.Critical]: "text-red-500",
};

export const CROWD_PREDICTION_DATA = [
    { name: '3 days ago', visitors: 2200 },
    { name: '2 days ago', visitors: 2900 },
    { name: 'Yesterday', visitors: 4100 },
    { name: 'Today', visitors: 3500 },
    { name: 'Tomorrow (Pred.)', visitors: 3800 },
    { name: 'In 2 days (Pred.)', visitors: 4500 },
];

export const INITIAL_CHAT_MESSAGE: ChatMessage = {
  sender: 'bot',
  text: 'Namaste! How can I help you with your darshan today? You can ask me about crowd status, timings, or even book a slot.'
};