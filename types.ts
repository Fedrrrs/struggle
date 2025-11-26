export enum StruggleLevel {
  HEAVEN = 'Рай на земле',
  GOOD_LIFE = 'Живём хорошо',
  NORMAL_BUT_TENSE = 'Нормально, но напряжённо',
  ANXIETY_THRESHOLD = 'Порог тревожности',
  PURE_ASS = 'Жопа в чистом виде',
  ABSOLUTE_DARKNESS = 'Абсолютный мрак',
  SUPER_ASS = 'Сверхжопа'
}

export interface ExpenseItem {
  id: string;
  category: string;
  amount: number;
}

export interface CalculationResult {
  netIncome: number;
  totalExpenses: number;
  indexScore: number; // 0 to 100+
  level: StruggleLevel;
  breakdown: ExpenseItem[];
  timestamp: number;
}

export interface RecommendationResponse {
  title: string;
  advice: string[];
}

export enum InputMode {
  SIMPLE = 'SIMPLE',
  DETAILED = 'DETAILED'
}