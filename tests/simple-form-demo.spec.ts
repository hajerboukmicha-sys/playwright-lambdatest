import { test, expect } from '@playwright/test';

test('LambdaTest - Simple Form Demo', async ({ page }) => {
  // Timeout augmenté à 60 secondes afin d'éviter les chargements
  test.setTimeout(60000);

  // 1. Aller directement sur la page Simple Form Demo
  await page.goto('https://www.lambdatest.com/selenium-playground/simple-form-demo');

  // 2. Préparer le message à entrer Hello me!!!
  const message = 'Hello Hajer!';

  // 3. Attendre que le champ de saisie soit prêt puis saisir le texte
  await page.waitForSelector('#user-message');
  await page.fill('#user-message', message);

  // 4. Cliquer sur le bouton pour afficher le message
  await page.click('#showInput');

  // 5. Vérifier que le message affiché correspond bien
  const output = await page.textContent('#message');
  expect(output?.trim()).toBe(message);
});
