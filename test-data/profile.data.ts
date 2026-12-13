import { dateData } from './date.data';

export interface ProfileGoals {
  kcal: string;
  protein: string;
  fat: string;
  carbs: string;
}

export const goalCases = [
  {
    id: 'TC-15.1',
    name: 'remaining calories when the total is below the goal',
    goals: { kcal: '2000', protein: '100', fat: '70', carbs: '250' },
    date: dateData.TC_15_1,
    expected: 'Pozostało: 1822 kcal',
  },
  {
    id: 'TC-15.2',
    name: 'zero remaining calories when the total equals the goal',
    goals: { kcal: '178', protein: '10', fat: '7', carbs: '25' },
    date: dateData.TC_15_2,
    expected: 'Pozostało: 0 kcal',
  },
  {
    id: 'TC-15.3',
    name: 'exceeded calories when the total is above the goal',
    goals: { kcal: '100', protein: '10', fat: '7', carbs: '7' },
    date: dateData.TC_15_3,
    expected: 'Przekroczono o 78 kcal',
  },
] as const;
