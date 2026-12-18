import { expect } from '@wdio/globals'
import Login from '../pageobjects/login.js'
import PhoneNumbers from '../pageobjects/phoneNumbers.js'

describe('TheCaseWork Phone Numbers', () => {
    beforeEach(async () => {
        await Login.openWebsite()
        await PhoneNumbers.openClients()
        await expect(PhoneNumbers.clientsSearchInput).toBeDisplayed()
        await PhoneNumbers.openCreateClient()
        await expect(PhoneNumbers.createClientForm).toBeDisplayed()
    })

    it('should select different phone types without changing the phone number', async () => {
        const types = PhoneNumbers.phoneTypes
        await PhoneNumbers.openPhoneTypeDropdown(0)
        for (const type of types) {
            await expect(PhoneNumbers.phoneTypeOption(0, type)).toBeDisplayed()
        }

        await PhoneNumbers.selectPhoneType(0, types[0])
        await expect(PhoneNumbers.phoneType(0)).toHaveText(types[0])
        const number = PhoneNumbers.generatePhoneNumber(PhoneNumbers.minDigits)
        await PhoneNumbers.enterPhoneNumber(0, number)
        await expect(PhoneNumbers.phoneNumber(0)).toHaveValue(number)

        for (const type of types.slice(1)) {
            await PhoneNumbers.selectPhoneType(0, type)
            await expect(PhoneNumbers.phoneType(0)).toHaveText(type)
            await expect(PhoneNumbers.phoneNumber(0)).toHaveValue(number)
        }
    })

    it('should validate the phone number field', async () => {
        await PhoneNumbers.enterClientName()
        await expect(PhoneNumbers.submitCreateClientButton).toBeEnabled()

        const min = PhoneNumbers.minDigits
        const max = PhoneNumbers.maxDigits

        const shortNumber = PhoneNumbers.generatePhoneNumber(min - 1)
        await PhoneNumbers.enterPhoneNumber(0, shortNumber)
        await expect(PhoneNumbers.invalidPhoneError).toBeDisplayed()
        await expect(PhoneNumbers.submitCreateClientButton).toBeDisabled()

        for (const length of [min, max]) {
            const number = PhoneNumbers.generatePhoneNumber(length)
            await PhoneNumbers.enterPhoneNumber(0, number)
            await expect(PhoneNumbers.phoneNumber(0)).toHaveValue(number)
            await expect(PhoneNumbers.invalidPhoneError).not.toBeDisplayed()
            await expect(PhoneNumbers.submitCreateClientButton).toBeEnabled()
        }

        const longNumber = PhoneNumbers.generatePhoneNumber(max + 1)
        await PhoneNumbers.enterPhoneNumber(0, longNumber)
        await expect(PhoneNumbers.phoneNumber(0)).toHaveValue(longNumber.slice(0, max))

        await PhoneNumbers.clearPhoneNumber(0)
        await expect(PhoneNumbers.phoneNumber(0)).toHaveValue(PhoneNumbers.emptyValue)

        for (const characters of PhoneNumbers.invalidCharacters) {
            await PhoneNumbers.enterPhoneNumber(0, characters)
            await expect(PhoneNumbers.phoneNumber(0)).toHaveValue(characters)
            await expect(PhoneNumbers.invalidPhoneError).toBeDisplayed()
            await expect(PhoneNumbers.submitCreateClientButton).toBeDisabled()

            await PhoneNumbers.clearPhoneNumber(0)
            await expect(PhoneNumbers.phoneNumber(0)).toHaveValue(PhoneNumbers.emptyValue)
            await expect(PhoneNumbers.invalidPhoneError).not.toBeDisplayed()
            await expect(PhoneNumbers.submitCreateClientButton).toBeEnabled()
        }

        await PhoneNumbers.enterPhoneNumber(0, PhoneNumbers.generatePhoneNumber(min))
        await PhoneNumbers.clearPhoneNumber(0)
        await expect(PhoneNumbers.phoneNumber(0)).toHaveValue(PhoneNumbers.emptyValue)
        await expect(PhoneNumbers.invalidPhoneError).not.toBeDisplayed()
        await expect(PhoneNumbers.submitCreateClientButton).toBeEnabled()
    })

    it('should add multiple phone numbers', async () => {
        const numbers = []
        const types = PhoneNumbers.phoneTypes

        await expect(PhoneNumbers.phoneNumberFields).toBeElementsArrayOfSize(1)
        await expect(PhoneNumbers.phoneNumber(0)).toBeDisplayed()
        await expect(PhoneNumbers.removePhoneButton(0)).not.toBeDisplayed()

        for (let index = 0; index < PhoneNumbers.maxPhoneNumbers; index++) {
            if (index > 0) {
                await expect(PhoneNumbers.addPhoneButton).toBeDisplayed()
                await PhoneNumbers.addPhoneNumber()
                await expect(PhoneNumbers.phoneNumberFields).toBeElementsArrayOfSize(index + 1)
                await expect(PhoneNumbers.phoneNumber(index)).toBeDisplayed()
                await expect(PhoneNumbers.phoneNumber(index)).toHaveValue(PhoneNumbers.emptyValue)
                await expect(PhoneNumbers.removePhoneButton(index)).toBeDisplayed()

                for (let previous = 0; previous < index; previous++) {
                    await expect(PhoneNumbers.phoneNumber(previous)).toHaveValue(numbers[previous])
                    await expect(PhoneNumbers.phoneType(previous)).toHaveText(types[previous])
                }
            }

            const number = PhoneNumbers.generatePhoneNumber(PhoneNumbers.minDigits + index)
            numbers.push(number)
            await expect(PhoneNumbers.phoneNumber(index)).toBeDisplayed()
            await PhoneNumbers.selectPhoneType(index, types[index])
            await PhoneNumbers.enterPhoneNumber(index, number)
        }

        for (let index = 0; index < PhoneNumbers.maxPhoneNumbers; index++) {
            await expect(PhoneNumbers.phoneNumber(index)).toHaveValue(numbers[index])
            await expect(PhoneNumbers.phoneType(index)).toHaveText(types[index])
            if (index > 0) {
                await expect(PhoneNumbers.removePhoneButton(index)).toBeDisplayed()
            }
        }

        await expect(PhoneNumbers.addPhoneButton).not.toBeDisplayed()
        await expect(PhoneNumbers.removePhoneButton(0)).not.toBeDisplayed()
    })

    it('should remove phone numbers without changing the remaining fields', async () => {
        const numbers = []
        const types = PhoneNumbers.phoneTypes
        const max = PhoneNumbers.maxPhoneNumbers

        for (let index = 0; index < max; index++) {
            if (index > 0) {
                await PhoneNumbers.addPhoneNumber()
            }

            const number = PhoneNumbers.generatePhoneNumber(PhoneNumbers.minDigits + index)
            numbers.push(number)
            await PhoneNumbers.selectPhoneType(index, types[index])
            await PhoneNumbers.enterPhoneNumber(index, number)
        }

        await expect(PhoneNumbers.phoneNumberFields).toBeElementsArrayOfSize(max)
        for (let index = 0; index < max; index++) {
            await expect(PhoneNumbers.phoneNumber(index)).toHaveValue(numbers[index])
            await expect(PhoneNumbers.phoneType(index)).toHaveText(types[index])
        }
        await expect(PhoneNumbers.addPhoneButton).not.toBeDisplayed()

        await PhoneNumbers.removePhoneNumber(1)
        await expect(PhoneNumbers.phoneNumberFields).toBeElementsArrayOfSize(max - 1)
        await expect(PhoneNumbers.phoneNumber(0)).toHaveValue(numbers[0])
        await expect(PhoneNumbers.phoneType(0)).toHaveText(types[0])
        await expect(PhoneNumbers.phoneNumber(1)).toHaveValue(numbers[2])
        await expect(PhoneNumbers.phoneType(1)).toHaveText(types[2])
        await expect(PhoneNumbers.addPhoneButton).toBeDisplayed()

        await PhoneNumbers.addPhoneNumber()
        await expect(PhoneNumbers.phoneNumberFields).toBeElementsArrayOfSize(max)
        await expect(PhoneNumbers.phoneNumber(max - 1)).toBeDisplayed()
        await expect(PhoneNumbers.phoneNumber(max - 1)).toHaveValue(PhoneNumbers.emptyValue)

        await PhoneNumbers.removePhoneNumber(max - 1)
        await expect(PhoneNumbers.phoneNumberFields).toBeElementsArrayOfSize(max - 1)
        await expect(PhoneNumbers.phoneNumber(0)).toHaveValue(numbers[0])
        await expect(PhoneNumbers.phoneType(0)).toHaveText(types[0])
        await expect(PhoneNumbers.phoneNumber(1)).toHaveValue(numbers[2])
        await expect(PhoneNumbers.phoneType(1)).toHaveText(types[2])

        await PhoneNumbers.removePhoneNumber(1)
        await expect(PhoneNumbers.phoneNumberFields).toBeElementsArrayOfSize(1)
        await expect(PhoneNumbers.phoneNumber(0)).toHaveValue(numbers[0])
        await expect(PhoneNumbers.phoneType(0)).toHaveText(types[0])

        await expect(PhoneNumbers.phoneNumber(0)).toBeDisplayed()
        await expect(PhoneNumbers.removePhoneButton(0)).not.toBeDisplayed()
    })

    it('should save all phone numbers and their corresponding types', async () => {
        const clientName = await PhoneNumbers.enterClientName()
        await expect(PhoneNumbers.clientNameInput).toHaveValue(clientName)
        await expect(PhoneNumbers.submitCreateClientButton).toBeEnabled()

        const numbers = []
        const type = PhoneNumbers.phoneTypes[0]
        const types = [type, type, PhoneNumbers.unselectedPhoneType]

        for (let index = 0; index < PhoneNumbers.maxPhoneNumbers; index++) {
            if (index > 0) {
                await PhoneNumbers.addPhoneNumber()
                await expect(PhoneNumbers.phoneNumberFields).toBeElementsArrayOfSize(index + 1)
            }

            if (index < PhoneNumbers.maxPhoneNumbers - 1) {
                await PhoneNumbers.selectPhoneType(index, types[index])
            }

            const number = PhoneNumbers.generatePhoneNumber(PhoneNumbers.minDigits + index)
            numbers.push(number)
            await PhoneNumbers.enterPhoneNumber(index, number)
            await expect(PhoneNumbers.phoneNumber(index)).toHaveValue(number)
            await expect(PhoneNumbers.phoneType(index)).toHaveText(types[index])
            await expect(PhoneNumbers.invalidPhoneError).not.toBeDisplayed()
        }

        await expect(PhoneNumbers.submitCreateClientButton).toBeEnabled()
        await PhoneNumbers.submitClient()
        await expect(PhoneNumbers.createClientForm).not.toBeDisplayed()
        await PhoneNumbers.searchClient(clientName)
        await expect(PhoneNumbers.clientRow(clientName)).toBeDisplayed()

        await PhoneNumbers.openClientInformation(clientName)
        await expect(PhoneNumbers.savedClientNameInput).toHaveValue(clientName)
        await expect(PhoneNumbers.phoneNumberFields).toBeElementsArrayOfSize(PhoneNumbers.maxPhoneNumbers)

        for (let index = 0; index < PhoneNumbers.maxPhoneNumbers; index++) {
            await expect(PhoneNumbers.phoneNumber(index)).toHaveValue(numbers[index])
            await expect(PhoneNumbers.phoneType(index)).toHaveText(types[index])
        }
    })

    it('should create a client without requiring phone numbers', async () => {
        const clientName = await PhoneNumbers.enterClientName()
        await expect(PhoneNumbers.clientNameInput).toHaveValue(clientName)
        await expect(PhoneNumbers.submitCreateClientButton).toBeEnabled()

        await expect(PhoneNumbers.phoneNumber(0)).toHaveValue(PhoneNumbers.emptyValue)
        await expect(PhoneNumbers.phoneType(0)).toHaveText(PhoneNumbers.unselectedPhoneType)
        await expect(PhoneNumbers.invalidPhoneError).not.toBeDisplayed()

        await PhoneNumbers.addPhoneNumber()
        await expect(PhoneNumbers.phoneNumberFields).toBeElementsArrayOfSize(2)
        await expect(PhoneNumbers.phoneNumber(1)).toBeDisplayed()

        const type = PhoneNumbers.phoneTypes[0]
        await PhoneNumbers.selectPhoneType(1, type)
        await expect(PhoneNumbers.phoneType(1)).toHaveText(type)
        await expect(PhoneNumbers.phoneNumber(1)).toHaveValue(PhoneNumbers.emptyValue)
        await expect(PhoneNumbers.phoneNumber(0)).toHaveValue(PhoneNumbers.emptyValue)
        await expect(PhoneNumbers.phoneType(0)).toHaveText(PhoneNumbers.unselectedPhoneType)
        await expect(PhoneNumbers.invalidPhoneError).not.toBeDisplayed()
        await expect(PhoneNumbers.submitCreateClientButton).toBeEnabled()

        await PhoneNumbers.submitClient()
        await expect(PhoneNumbers.createClientForm).not.toBeDisplayed()
        await PhoneNumbers.searchClient(clientName)
        await expect(PhoneNumbers.clientRow(clientName)).toBeDisplayed()
    })
})
