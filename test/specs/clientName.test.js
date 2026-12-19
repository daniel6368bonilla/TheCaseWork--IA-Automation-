import { expect } from '@wdio/globals'
import ClientName from '../pageobjects/clientName.js'

describe('TheCaseWork Client Name', () => {
    beforeEach(async () => {
        await ClientName.openWebsite()
        await ClientName.openClients()
        await expect(ClientName.clientsSearchInput).toBeDisplayed()
    })

    it('should require a client name and accept different character types', async () => {
        await ClientName.openCreateClient()
        await expect(ClientName.createClientForm).toBeDisplayed()
        await expect(ClientName.clientNameInput).toHaveValue(ClientName.emptyValue)
        await expect(ClientName.submitCreateClientButton).toBeDisabled()

        for (const name of ClientName.generateNameInputs()) {
            await ClientName.enterName(name)
            await expect(ClientName.clientNameInput).toHaveValue(name)
            await expect(ClientName.nameValidationError).not.toBeDisplayed()
            await expect(ClientName.clientNameInput).not.toHaveAttribute('aria-invalid', 'true')
            await expect(ClientName.submitCreateClientButton).toBeEnabled()
        }
    })

    it('should enforce the client name character limit and required field validation', async () => {
        await ClientName.openCreateClient()
        await expect(ClientName.createClientForm).toBeDisplayed()

        const max = ClientName.maxNameLength
        for (const length of [max - 1, max]) {
            const name = ClientName.generateText(length)
            await ClientName.enterName(name)
            await expect(ClientName.clientNameInput).toHaveValue(name)
            await expect(ClientName.nameValidationError).not.toBeDisplayed()
            await expect(ClientName.submitCreateClientButton).toBeEnabled()
        }

        const longName = ClientName.generateText(max + 1)
        await ClientName.enterName(longName)
        await expect(ClientName.clientNameInput).toHaveValue(longName.slice(0, max))

        await ClientName.clearName()
        await expect(ClientName.clientNameInput).toHaveValue(ClientName.emptyValue)
        await expect(ClientName.nameValidationError).toBeDisplayed()
        await expect(ClientName.nameValidationError).toHaveText(ClientName.requiredNameError)
        await expect(ClientName.submitCreateClientButton).toBeDisabled()
        await expect(ClientName.createClientForm).toBeDisplayed()

        const validName = await ClientName.enterClientName()
        await expect(ClientName.clientNameInput).toHaveValue(validName)
        await expect(ClientName.nameValidationError).not.toBeDisplayed()
        await expect(ClientName.submitCreateClientButton).toBeEnabled()
    })

    it('should create clients with duplicate and whitespace-only names', async () => {
        const existingName = await ClientName.retrieveExistingClientName()
        expect(existingName).toBeTruthy()
        const blankCount = (await ClientName.blankClientNames).length

        await ClientName.searchClient(existingName)
        const existingCount = (await ClientName.matchingClientNames(existingName)).length
        expect(existingCount).toBeGreaterThan(0)

        await ClientName.openCreateClient()
        await expect(ClientName.createClientForm).toBeDisplayed()
        await ClientName.enterName(existingName)
        await expect(ClientName.clientNameInput).toHaveValue(existingName)
        await expect(ClientName.nameValidationError).not.toBeDisplayed()
        await expect(ClientName.submitCreateClientButton).toBeEnabled()

        await ClientName.submitClient()
        await expect(ClientName.createClientForm).not.toBeDisplayed()
        await ClientName.searchClient(existingName)
        await expect(ClientName.matchingClientNames(existingName)).toBeElementsArrayOfSize(existingCount + 1)

        await ClientName.clearSearch()
        await expect(ClientName.clientsSearchInput).toHaveValue(ClientName.emptyValue)
        await ClientName.openCreateClient()
        await expect(ClientName.createClientForm).toBeDisplayed()

        const whitespaceName = ClientName.generateWhitespaceName()
        await ClientName.enterName(whitespaceName)
        expect(await ClientName.clientNameInput.getValue()).toBe(whitespaceName)
        await expect(ClientName.nameValidationError).not.toBeDisplayed()
        await expect(ClientName.submitCreateClientButton).toBeEnabled()

        await ClientName.submitClient()
        await expect(ClientName.createClientForm).not.toBeDisplayed()
        await expect(ClientName.blankClientNames).toBeElementsArrayOfSize(blankCount + 1)
    })
})
