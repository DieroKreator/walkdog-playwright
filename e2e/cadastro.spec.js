import { test, expect } from '@playwright/test'

import { signupPage } from '../support/pages/signup'

const walker = {
    nome: 'João Sanchez',
    email: 'jsanchez@walkdog.com',
    cpf: '06192275084',
    cep: '13050-250',
    numero: '100',
    info: 'Casa',
    documento: 'IDoc.png'
}

test('test', async ({ page }) => {

    const signup = signupPage(page)

    await signup.open()
    await signup.submit(walker)

    const message = page.locator('#swal2-html-container')

    await expect(message)
        .toContainText('Recebemos o seu cadastro e em breve retornaremos o contato.')
})