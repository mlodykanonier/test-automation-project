export interface NewProduct {
  name: string;
  kcal: string;
  protein: string;
  fat: string;
  carbs: string;
}

export const productData = {
  // nutrition values only; the name is generated per test
  customProduct: {
    kcal: '100',
    protein: '10',
    fat: '5',
    carbs: '20',
  },
  uniqueProductName: (prefix = 'Test product'): string =>
    `${prefix} ${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
} as const;

export const invalidProductCases = [
  {
    id: 'TC-13.1',
    name: 'an empty name',
    override: { name: '' },
    message: 'Nazwa produktu musi mieć od 1 do 200 znaków.',
  },
  {
    id: 'TC-13.2',
    name: 'calories above the maximum (901)',
    override: { kcal: '901' },
    message: 'Pole „Kalorie (kcal / 100 g)" musi być liczbą z zakresu 0–900.',
  },
  {
    id: 'TC-13.3',
    name: 'protein above the maximum (101)',
    override: { protein: '101' },
    message: 'Pole „Białko (g / 100 g)" musi być liczbą z zakresu 0–100.',
  },
] as const;