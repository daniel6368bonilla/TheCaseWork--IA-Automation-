import { $, $$, browser } from '@wdio/globals'
import { Key } from 'webdriverio'
import Clients from './clients.js'

class ClientName extends Clients {

    clientNamePrefix = 'Client Name Validation'
    maxNameLength = 150
    accentedLetters = 'áéíóúÁÉÍÓÚñÑüÜ'
    requiredNameError = 'Name is a required field.'

    get nameValidationError() {
        return $('.fui-Field:has([data-testid="party-dialog-name-input"]) [role="alert"]')
    }

    get clientNames() {
        return $$('[role="row"] .fui-Persona__primaryText')
    }

    matchingClientNames(name) {
        return $$(`span.fui-Persona__primaryText=${name}`)
    }

    get blankClientNames() {
        return $$('//*[@role="row"]//span[contains(@class, "fui-Persona__primaryText")][normalize-space(.)=""]')
    }

    generateNameInputs() {
        return [
            this.generateText(1),
            this.generateText(this.sampleLength, this.digits),
            this.specialCharacters,
            this.generateText(this.sampleLength, this.accentedLetters),
            this.generateText(this.sampleLength) + this.generateText(this.sampleLength, this.digits)
        ]
    }

    generateWhitespaceName() {
        return ' '.repeat(this.sampleLength)
    }

    async enterName(value) {
        await this.clientNameInput.setValue(value)
        await browser.keys(Key.Tab)
    }

    async clearName() {
        await this.clearInput(this.clientNameInput)
        await browser.keys(Key.Tab)
    }

    async retrieveExistingClientName() {
        await browser.waitUntil(async () => (await this.clientNames).length > 0)

        const names = []
        for (const client of await this.clientNames) {
            const name = await client.getText()
            if (name.trim()) {
                names.push(name)
            }
        }

        const testName = names.find(name => name.startsWith('Phone Validation ') || name.startsWith('URL Validation ') || name.startsWith(this.clientNamePrefix))
        return testName || names[0]
    }

    async clearSearch() {
        await this.clearInput(this.clientsSearchInput, this.clientsSearchInput)
    }
}

export default new ClientName()
