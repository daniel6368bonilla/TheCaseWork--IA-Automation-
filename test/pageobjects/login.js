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
        await this.username.setValue(process.env.Casework_Username)
        await this.password.setValue(process.env.Casework_Password)
        await this.loginButton.waitForEnabled()
        await this.loginButton.click()
    }

    async openSection(getButton) {
        await browser.waitUntil(async () => {
            return await this.username.isDisplayed() || await getButton().isDisplayed()
        }, { timeout: 15000 })

        if (await this.username.isDisplayed()) {
            await this.login()
        }

        try {
            await getButton().waitForClickable({ timeout: 15000 })
        } catch {
            await browser.refresh()
            await getButton().waitForClickable()
        }

        await getButton().click()
    }
}

export default new Login()
