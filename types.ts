
export interface Step {
  letter: string;
  word: string;
  emoji: string;
  question: string;
}

export interface CheckInModel {
  id: string;
  acronym: string;
  title: string;
  emoji: string;
  color: string;
  buttonColor: string;
  description: string;
  recommended?: string;
  steps: Step[];
}

export interface JoyPlan {
  id: number;
  activity: string;
  time?: string;
}

export type View = 'home' | 'checkin' | 'summary' | 'coach';
export type HomeTab = 'checkins' | 'joy';
export type Turn = 'neutral' | 'husband' | 'wife';

export interface AIInsight {
  mood: string;
  encouragement: string;
  suggestedFocus: string;
}

export interface DateIdea {
  title: string;
  description: string;
  whyItWorks: string;
}
