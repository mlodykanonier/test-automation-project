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
