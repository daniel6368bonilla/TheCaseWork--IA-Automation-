import { $, $$ } from '@wdio/globals'
import Clients from './clients.js'

class PhoneNumbers extends Clients {

    clientNamePrefix = 'Phone Validation'
    phoneTypes = ['Cell', 'Office', 'Other']
    minDigits = 7
    maxDigits = 20
    maxPhoneNumbers = 3
    invalidCharacters = ['abc', '*#$@']
    unselectedPhoneType = 'Select Type'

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

    async clearPhoneNumber(index) {
        await this.clearInput(this.phoneNumber(index))
    }
}

export default new PhoneNumbers()
