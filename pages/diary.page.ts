import { Page } from '@playwright/test';
import { TopMenuComponents } from '../components/top-menu.components';

export class DiaryPage {
  constructor(private page: Page) {}

  topMenu = new TopMenuComponents(this.page);
}
