import { $, browser } from '@wdio/globals'
import CaseWork from './casework.js'

class Login extends CaseWork {

    get username() {
        return $('[data-testid="login-username"]')
    }

    get password() {
        return $('[data-testid="login-password"]')
    }

    get loginButton() {
        return $('[data-testid="login-submit"]')
    }

    async login() {
        await this.username.setValue(process.env.Casework_Username, { mask: true })
        await this.password.setValue(process.env.Casework_Password, { mask: true })
        await this.loginButton.waitForEnabled()
        await this.loginButton.click()
    }

    async waitForSection(getButton) {
        await browser.waitUntil(async () => {
            return await this.username.isDisplayed() || await getButton().isDisplayed()
        }, { timeout: 15000, timeoutMsg: 'Login form or section navigation did not appear' })

        if (await this.username.isDisplayed()) {
            await this.login()
        }

        await getButton().waitForClickable({ timeout: 15000, timeoutMsg: 'Section navigation did not become clickable' })
    }

    async openSection(getButton) {
        try {
            await this.waitForSection(getButton)
        } catch {
            await browser.refresh()
            await this.waitForSection(getButton)
        }

        await getButton().click()
    }
}

export default new Login()
