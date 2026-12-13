import { loggedInTest as test, expect } from '../fixtures';
import { LoginPage } from '../pages/login.page';
import { DiaryPage } from '../pages/diary.page';
import { loginData } from '../test-data/login.data';
import {
  NewProduct,
  productData,
  invalidProductCases,
} from '../test-data/product.data';

test.describe('Product tests', () => {
  test('TC-12.1: successful add of a custom product', async ({
    diaryPage,
    newProductPage,
  }) => {
    // Arrange
    await diaryPage.topMenu.newProductLink.click();

    const product: NewProduct = {
      ...productData.customProduct,
      name: productData.uniqueProductName(),
    };

    // Act
    await newProductPage.submitNewProductForm(product);

    // Assert
    await expect(newProductPage.addNewProductMessage).toBeVisible();
    await expect(newProductPage.addNewProductMessage).toContainText(
      product.name,
    );
  });

  test('TC-12.2: successful search of a custom product by its author', async ({
    diaryPage,
    newProductPage,
    page,
  }) => {
    // Arrange
    await diaryPage.topMenu.newProductLink.click();

    const product: NewProduct = {
      ...productData.customProduct,
      name: productData.uniqueProductName(),
    };
    await newProductPage.submitNewProductForm(product);
    await expect(newProductPage.addNewProductMessage).toContainText(
      product.name,
    );
    await page.goBack();
    await expect(page).toHaveURL(/\/diary/);

    // Act
    await diaryPage.searchInput.fill(product.name);

    // Assert
    await expect(diaryPage.productList).toBeVisible();
    await expect(diaryPage.productList).toContainText(product.kcal);
  });

  test('TC-12.3: custom product is not visible to another user', async ({
    diaryPage,
    newProductPage,
    browser,
  }) => {
    // Arrange: author (default page, logged in logged in by the loggedInTest fixture) saves the product
    await diaryPage.topMenu.newProductLink.click();

    const product: NewProduct = {
      ...productData.customProduct,
      name: productData.uniqueProductName(),
    };
    await newProductPage.submitNewProductForm(product);
    await expect(newProductPage.addNewProductMessage).toContainText(
      product.name,
    );

    // Arrange: observer logs in in a separate browser context
    const observerContext = await browser.newContext();
    try {
      const observerPage = await observerContext.newPage();
      const observerLoginPage = new LoginPage(observerPage);
      const observerDiaryPage = new DiaryPage(observerPage);

      await observerPage.goto('/login');
      await observerLoginPage.login(
        loginData.observerEmail,
        loginData.validPassword,
      );

      // Act
      await observerDiaryPage.searchInput.fill(product.name);

      // Assert
      await expect(observerDiaryPage.emptyListMessage).toBeVisible();
      await expect(observerDiaryPage.productList).toHaveCount(0);
    } finally {
      await observerContext.close();
    }
  });

  for (const invalid of invalidProductCases) {
    test(`${invalid.id}: unsuccessful add of a custom product with ${invalid.name}`, async ({
      diaryPage,
      newProductPage,
    }) => {
      // Arrange
      await diaryPage.topMenu.newProductLink.click();
      const product: NewProduct = {
        ...productData.customProduct,
        name: productData.uniqueProductName(),
        ...invalid.override,
      };

      // Act
      await newProductPage.submitNewProductForm(product);

      // Assert
      await expect(newProductPage.addNewProductMessage).toHaveText(
        invalid.message,
      );
    });
  }
});
