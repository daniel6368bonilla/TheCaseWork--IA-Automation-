import { $ } from '@wdio/globals'
import Clients from './clients.js'

class ClientUrl extends Clients {

    clientNamePrefix = 'URL Validation'
    domain = 'example.com'
    letters = 'abcdefghijklmnopqrstuvwxyz'
    digits = '0123456789'
    specialCharacters = '!@#$%^&*()'
    sampleLength = 10
    longInputLength = 1500

    get urlInput() {
        return $('[data-testid="party-dialog-url-input"]')
    }

    get urlValidationError() {
        return $('.fui-Field:has([data-testid="party-dialog-url-input"]) [role="alert"]')
    }

    get savedUrlInput() {
        return $('[data-testid="edit-party-url-input"]')
    }

    generateText(length, characters = this.letters) {
        let text = ''
        for (let index = 0; index < length; index++) {
            text += characters[Math.floor(Math.random() * characters.length)]
        }
        return text
    }

    generateUrl(protocol = 'https') {
        return `${protocol}://${this.domain}/${this.generateText(this.sampleLength)}`
    }

    generateUrlInputs() {
        const text = this.generateText(this.sampleLength)
        const path = this.generateText(this.sampleLength)

        return [
            this.generateUrl('http'),
            this.generateUrl(),
            `${this.domain}/${text}`,
            `www.${this.domain}/${text}`,
            text,
            this.generateText(this.sampleLength, this.digits),
            this.specialCharacters,
            `https://${this.domain}/${text} ${path}`,
            `https://${text}.${this.domain}`,
            `https://${this.domain}/${text}/${path}`,
            `https://${this.domain.toUpperCase()}/${path.toUpperCase()}`
        ]
    }

    generateLongInput() {
        return this.generateText(this.longInputLength)
    }

    async enterUrl(value) {
        await this.urlInput.setValue(value)
        await this.clientNameInput.click()
    }

    async clearUrl() {
        await this.clearInput(this.urlInput)
    }
}

export default new ClientUrl()
