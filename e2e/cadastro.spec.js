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

test('deve cadastrar com sucesso', async ({ page }) => {

    const signup = signupPage(page)

    await signup.open()
    await signup.submit(walker)

    const message = page.locator('#swal2-html-container')

    await expect(message)
        .toContainText('Recebemos o seu cadastro e em breve retornaremos o contato.')
})

test('não deve cadastrar com email incorreto', async ({ page }) => {

    const signup = signupPage(page)

    await signup.open()
    await signup.submit({ ...walker, email: 'www.jsanchez.com' })

    await expect(signup.alertError())
        .toContainText('Informe um email válido')
})

test('não deve cadastrar com numero igual a zero', async ({ page }) => {

    const signup = signupPage(page)

    await signup.open()
    await signup.submit({ ...walker, numero: '0' })

    await expect(signup.alertError())
        .toContainText('Informe um número maior que zero')
})

test('não deve cadastrar quando o nome não é informado', async ({ page }) => {

    const signup = signupPage(page)

    await signup.open()
    await signup.submit({ ...walker, nome: '' })

    await expect(signup.alertError())
        .toContainText('Informe o seu nome completo')
})

test('não deve cadastrar quando o CEP não é informado', async ({ page }) => {

    const signup = signupPage(page)

    await signup.open()
    await signup.submit({ ...walker, cep: '' })

    await expect(signup.alertError())
        .toContainText('Informe o seu CEP')
})

test('não deve cadastrar quando o email nǎo é informado', async ({ page }) => {
    const signup = signupPage(page)

    await signup.open()
    await signup.submit({ ...walker, email: '' })

    await expect(signup.alertError())
        .toContainText('Informe o seu melhor email')
})