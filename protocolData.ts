/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: 'xixi' | 'coco' | 'tapete' | 'filhotes' | 'adultos' | 'recompensas_acidentes';
}

export interface DayProtocol {
  dayNum: number;
  title: string;
  objective: string;
  tasks: string[];
  signalsOfProgress: string[];
  mistakesToAvoid: string[];
  explanation: string;
  practicalExamples: string[];
  checklist: string[];
  summary: string;
}

export interface TrackerDay {
  dayNum: number;
  peeSuccess: number;
  peeError: number;
  poopSuccess: number;
  poopError: number;
  notes: string;
  completed: boolean;
  date?: string;
}

export interface QuizAnswers {
  dogName: string;
  dogAge: 'under_6m' | '6m_to_1y' | 'adult' | 'senior';
  housing: 'apartment_small' | 'apartment_large' | 'house_yard' | 'house_large';
  routine: 'strict' | 'flexible' | 'none_away_all_day';
  currentIssue: 'pees_anywhere' | 'excitement_pee' | 'submissive_pee' | 'marks_territory';
  otherPets: 'yes' | 'no';
}
