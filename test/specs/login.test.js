import { expect } from '@wdio/globals'
import Login from '../pageobjects/login.js'

describe('TheCaseWork Login', () => {

    it('should login with valid credentials', async () => {
        await Login.openWebsite()
        await Login.login()

        await expect(Login.loginButton).not.toBeDisplayed()
    })
})