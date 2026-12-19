import { $, browser } from '@wdio/globals'
import { Key } from 'webdriverio'
import CaseWork from './casework.js'
import Login from './login.js'

export default class Clients extends CaseWork {

    clientNamePrefix = 'Automation Client'
    emptyValue = ''
    letters = 'abcdefghijklmnopqrstuvwxyz'
    digits = '0123456789'
    specialCharacters = '!@#$%^&*()'
    sampleLength = 10

    get clientsButton() {
        return $('[data-testid="vert-nav-clients-parties"]')
    }

    get createClientButton() {
        return $('[data-testid="parties-create-button"]')
    }

    get clientsSearchInput() {
        return $('[data-testid="search-input"]')
    }

    get createClientForm() {
        return $('[role="dialog"]')
    }

    get clientNameInput() {
        return $('[data-testid="party-dialog-name-input"]')
    }

    get submitCreateClientButton() {
        return $('[data-testid="party-dialog-create-button"]')
    }

    get savedClientNameInput() {
        return $('[data-testid="edit-party-name-input"]')
    }

    get clientsBreadcrumb() {
        return $('[data-testid="parties-page-breadcrumb-home-button"]')
    }

    clientRow(name) {
        return $(`//*[@role="row"][.//*[@role="gridcell"]//span[normalize-space(.)="${name}"]]`)
    }

    async openClients() {
        await browser.waitUntil(async () => {
            return await Login.username.isDisplayed() || await this.clientsButton.isDisplayed()
        }, { timeout: 15000 })

        if (await Login.username.isDisplayed()) {
            await Login.login()
        }

        try {
            await this.clientsButton.waitForClickable({ timeout: 15000 })
        } catch {
            await browser.refresh()
            await this.clientsButton.waitForClickable()
        }

        await this.clientsButton.click()
    }

    async openCreateClient() {
        await this.createClientButton.waitForClickable()
        await this.createClientButton.click()
    }

    generateText(length, characters = this.letters) {
        let text = ''
        for (let index = 0; index < length; index++) {
            text += characters[Math.floor(Math.random() * characters.length)]
        }
        return text
    }

    async enterClientName() {
        const name = `${this.clientNamePrefix} ${Date.now()}`
        await this.clientNameInput.setValue(name)
        return name
    }

    async submitClient() {
        await this.submitCreateClientButton.click()
    }

    async searchClient(name) {
        await this.clientsSearchInput.waitForDisplayed()
        await this.clientsSearchInput.setValue(name)
    }

    async openClientInformation(name) {
        await this.clientRow(name).moveTo()
        const editButton = this.clientRow(name).$('button[aria-label="Edit"]')
        await editButton.waitForClickable()
        await editButton.click()
    }

    async returnToClients() {
        await this.clientsBreadcrumb.click()
    }

    async clearInput(field, focusAfterClear = this.clientNameInput) {
        await field.click()
        await browser.keys([Key.Ctrl, 'a'])
        await browser.keys(Key.Backspace)
        await focusAfterClear.click()
    }
}
