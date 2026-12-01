import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { loginData } from '../test-data/login.data';
import { DiaryPage } from '../pages/diary.page';
import { NewProductPage } from '../pages/newProduct.page';


test.describe('New product tests', () => {
  let newProductPage: NewProductPage;

  test.beforeEach(async ({ page }) => {
    const validEmail = loginData.validEmail;
    const validPassword = loginData.validPassword;

    await page.goto('/');
    const loginPage = new LoginPage(page);
    await loginPage.login(validEmail, validPassword);
    
    newProductPage = new NewProductPage(page);
  });
  

  test('TC-12.1: successful add of a custom product', async ({ page }) => {
    // Arrange
    let productName = 'Custom Product';
    const diaryPage = new DiaryPage(page);
    await diaryPage.topMenu.newProductLink.click();

    // Act    
    await newProductPage.submitNewProductForm(
      productName,
      '100',
      '10',
      '5',
      '20',
    );

    // Assert
    await expect(newProductPage.addNewProductSuccessMessage).toBeVisible();
    await expect(newProductPage.addNewProductSuccessMessage).toContainText(
      productName,
    );
  });
});
