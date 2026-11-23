import { Page } from '@playwright/test';
import { TopMenuComponents } from '../components/top-menu.components';

export class DiaryPage {
  constructor(private page: Page) {}

  topMenu = new TopMenuComponents(this.page);
  searchInput = this.page.getByRole('searchbox', { name: 'Szukaj produktu' });
  productList = this.page.getByTestId('product-item');
  emptyListMessage = this.page.getByText('Brak wyników');
}
