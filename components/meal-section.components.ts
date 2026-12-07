import { type Locator } from '@playwright/test';

export class MealSectionComponents {
  readonly root: Locator;
  readonly entries: Locator;

  constructor(root: Locator) {
    this.root = root;
    this.entries = root.getByTestId('entry-row');
  }
}
