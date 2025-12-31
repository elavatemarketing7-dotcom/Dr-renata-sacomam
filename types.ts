
export interface Question {
  id: number;
  text: string;
  options: string[];
}

export type AppState = 'ENTRY' | 'QUIZ' | 'RESULT' | 'MAIN_SITE';

export interface QuizAnswers {
  [key: number]: string;
}
