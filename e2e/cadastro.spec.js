import { test, expect } from '@playwright/test'

test('test', async ({ page }) => {
    await page.goto('https://walkdog.vercel.app/signup')

    await page
        .getByRole('textbox', { name: 'Nome completo' })
        .fill('João Pessoa')

    await page
        .getByRole('textbox', { name: 'E-mail' })
        .fill('jpessoa@walkdog.com')

    await page
        .getByRole('textbox', { name: 'CPF somente números' })
        .fill('45678912307')

    await page
        .getByRole('textbox', { name: 'CEP' })
        .fill('91210180')

    await page
        .getByRole('button', { name: 'Buscar CEP' })
        .click()

    await page
        .getByPlaceholder('Número', { exact: true })
        .fill('100')

    await page
        .getByRole('textbox', { name: 'Complemento' })
        .fill('415')

    await page
        .getByRole('listitem')
        .filter({ hasText: 'Cuidar' })
        .click()

    await page.setInputFiles('[type=file]', 'support/fixtures/IDoc.png')

    await page
        .getByRole('button', { name: 'Cadastrar' })
        .click()

    const message = page.locator('#swal2-html-container')

    await expect(message)
        .toContainText('Recebemos o seu cadastro e em breve retornaremos o contato.')
})