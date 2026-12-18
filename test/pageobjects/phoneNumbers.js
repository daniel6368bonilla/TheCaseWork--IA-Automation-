import { $, $$, browser } from '@wdio/globals'
import { Key } from 'webdriverio'
import CaseWork from './casework.js'
import Login from './login.js'

class PhoneNumbers extends CaseWork {

    phoneTypes = ['Cell', 'Office', 'Other']
    minDigits = 7
    maxDigits = 20
    maxPhoneNumbers = 3
    invalidCharacters = ['abc', '*#$@']
    unselectedPhoneType = 'Select Type'
    emptyValue = ''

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

    clientRow(name) {
        return $(`//*[@role="row"][.//*[@role="gridcell"]//span[normalize-space(.)="${name}"]]`)
    }

    phoneType(index) {
        return $(`[data-testid="phone-panel-type-combobox-${index}"]`)
    }

    phoneNumber(index) {
        return $(`[data-testid="phone-panel-number-input-${index}"]`)
    }

    get phoneNumberFields() {
        return $$('[data-testid^="phone-panel-number-input-"]')
    }

    phoneTypeOption(index, type) {
        return $(`[data-testid="phone-panel-type-combobox-${index}-${type}-option"]`)
    }

    get addPhoneButton() {
        return $('[data-testid="phone-panel-add-button"]')
    }

    removePhoneButton(index) {
        return $(`[data-testid="phone-panel-remove-button-${index}"]`)
    }

    get invalidPhoneError() {
        return $('div[role="alert"]=Invalid phone number')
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

    async openPhoneTypeDropdown(index) {
        if (await this.phoneType(index).getAttribute('aria-expanded') !== 'true') {
            await this.phoneType(index).click()
        }
    }

    async selectPhoneType(index, type) {
        await this.openPhoneTypeDropdown(index)
        await this.phoneTypeOption(index, type).waitForClickable()
        await this.phoneTypeOption(index, type).click()
    }

    async addPhoneNumber() {
        await this.addPhoneButton.click()
    }

    async removePhoneNumber(index) {
        await this.removePhoneButton(index).click()
    }

    generatePhoneNumber(length) {
        let number = ''

        for (let i = 0; i < length; i++) {
            number += Math.floor(Math.random() * 10)
        }

        return number
    }

    async enterPhoneNumber(index, number) {
        await this.phoneNumber(index).setValue(number)
        await this.clientNameInput.click()
    }

    async enterClientName() {
        const name = `Phone Validation ${Date.now()}`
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

    async clearPhoneNumber(index) {
        await this.phoneNumber(index).click()
        await browser.keys([Key.Ctrl, 'a'])
        await browser.keys(Key.Backspace)
        await this.clientNameInput.click()
    }
}

export default new PhoneNumbers()
