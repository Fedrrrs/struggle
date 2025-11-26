import { StruggleLevel } from './types';

export const APP_TITLE = "Индекс Жопы™";

export const DEFAULT_CATEGORIES = [
  { id: 'housing', label: 'Жилье (Аренда/Ипотека)' },
  { id: 'utilities', label: 'ЖКХ (Свет, Вода, Интернет)' },
  { id: 'food', label: 'Еда и Продукты' },
  { id: 'transport', label: 'Транспорт (Такси, Авто)' },
  { id: 'healthcare', label: 'Здоровье и Лекарства' },
  { id: 'debt', label: 'Кредиты и Долги' },
  { id: 'savings', label: 'Обязательные сбережения' }, 
  { id: 'other', label: 'Прочее необходимое' },
];

export const getLevelConfig = (score: number) => {
  if (score <= 20) {
    return {
      level: StruggleLevel.HEAVEN,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/20',
      borderColor: 'border-emerald-500',
      description: "Вы тратите меньше пятой части дохода на базовую жизнь. Живёте, кайфуете, можете позволить себе внезапно купить тостер за 40к просто потому что красивый.",
      emoji: "😇"
    };
  } else if (score <= 35) {
    return {
      level: StruggleLevel.GOOD_LIFE,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/20',
      borderColor: 'border-cyan-500',
      description: "Базовые расходы есть, но не душат. Можно копить, инвестировать, иногда тратить без боли. Это зона «всё под контролем».",
      emoji: "😎"
    };
  } else if (score <= 50) {
    return {
      level: StruggleLevel.NORMAL_BUT_TENSE,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20',
      borderColor: 'border-blue-500',
      description: "Жизнь ок, но уже приходится думать: «А может, в следующем месяце без отпусков?» Это уровень лёгкого экономического зуда.",
      emoji: "🤔"
    };
  } else if (score <= 70) {
    return {
      level: StruggleLevel.ANXIETY_THRESHOLD,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/20',
      borderColor: 'border-yellow-500',
      description: "Деньги есть, но жить становится тяжело. В этой зоне уже чувствуешь каждую коммуналку и обидно переплачивать за доставку. Если здесь — держитесь, вы не одни.",
      emoji: "😬"
    };
  } else if (score <= 90) {
    return {
      level: StruggleLevel.PURE_ASS,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/20',
      borderColor: 'border-orange-500',
      description: "Это режим «выжить до зарплаты». Любой форс-мажор превращается в кризис. Экономика семьи на адреналине.",
      emoji: "🥵"
    };
  } else if (score <= 100) {
    return {
      level: StruggleLevel.ABSOLUTE_DARKNESS,
      color: 'text-red-600',
      bgColor: 'bg-red-600/20',
      borderColor: 'border-red-600',
      description: "Работаешь только чтобы оплатить работу жизни. Ничего не остаётся. Ноль эмоций, ноль сбережений, ноль кайфа.",
      emoji: "💀"
    };
  } else {
    return {
      level: StruggleLevel.SUPER_ASS,
      color: 'text-purple-500',
      bgColor: 'bg-purple-600/20',
      borderColor: 'border-purple-600',
      description: "Вы тратите больше, чем зарабатываете. Это уровень «кредитная ловушка», «мама, забери меня» и «я уезжаю в деревню растить розмарин».",
      emoji: "🧟"
    };
  }
};