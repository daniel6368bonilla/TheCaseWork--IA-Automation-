import { $ } from '@wdio/globals'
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
}

export default new Login()