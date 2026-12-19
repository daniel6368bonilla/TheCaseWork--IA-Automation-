import { browser } from '@wdio/globals'
import { Key } from 'webdriverio'

export default class CaseWork {

    emptyValue = ''
    letters = 'abcdefghijklmnopqrstuvwxyz'
    digits = '0123456789'
    specialCharacters = '!@#$%^&*()'
    accentedLetters = 'áéíóúÁÉÍÓÚñÑüÜ'
    sampleLength = 10

    openWebsite() {
        return browser.url('/')
    }

    generateText(length, characters = this.letters) {
        let text = ''
        for (let index = 0; index < length; index++) {
            text += characters[Math.floor(Math.random() * characters.length)]
        }
        return text
    }

    generateUniqueName(prefix) {
        return `${prefix} ${Date.now()}`
    }

    async clearField(field) {
        await field.click()
        await browser.keys([Key.Ctrl, 'a'])
        await browser.keys(Key.Backspace)
    }
}
