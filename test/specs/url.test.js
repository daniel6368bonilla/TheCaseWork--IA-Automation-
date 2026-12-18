import { expect } from '@wdio/globals'
import ClientUrl from '../pageobjects/url.js'

describe('TheCaseWork URL', () => {
    beforeEach(async () => {
        await ClientUrl.openWebsite()
        await ClientUrl.openClients()
        await expect(ClientUrl.clientsSearchInput).toBeDisplayed()
        await ClientUrl.openCreateClient()
        await expect(ClientUrl.createClientForm).toBeDisplayed()
    })

    it('should accept different URL formats and input values', async () => {
        for (const value of ClientUrl.generateUrlInputs()) {
            await ClientUrl.enterUrl(value)
            await expect(ClientUrl.urlInput).toHaveValue(value)
            await expect(ClientUrl.urlValidationError).not.toBeDisplayed()
            await expect(ClientUrl.urlInput).not.toHaveAttribute('aria-invalid', 'true')
        }
    })

    it('should accept long URL values and allow clearing the field', async () => {
        const firstUrl = ClientUrl.generateUrl()
        const longInput = ClientUrl.generateLongInput()

        for (const value of [firstUrl, longInput]) {
            await ClientUrl.enterUrl(value)
            await expect(ClientUrl.urlInput).toHaveValue(value)
            await expect(ClientUrl.urlValidationError).not.toBeDisplayed()
            await expect(ClientUrl.urlInput).not.toHaveAttribute('aria-invalid', 'true')
        }

        await ClientUrl.clearUrl()
        await expect(ClientUrl.urlInput).toHaveValue(ClientUrl.emptyValue)

        const newUrl = ClientUrl.generateUrl('http')
        await ClientUrl.enterUrl(newUrl)
        await expect(ClientUrl.urlInput).toHaveValue(newUrl)
        await expect(ClientUrl.urlValidationError).not.toBeDisplayed()
        await expect(ClientUrl.urlInput).not.toHaveAttribute('aria-invalid', 'true')
    })

    it('should create a client without a URL and save an entered URL', async () => {
        const firstClient = await ClientUrl.enterClientName()
        await expect(ClientUrl.clientNameInput).toHaveValue(firstClient)
        await expect(ClientUrl.submitCreateClientButton).toBeEnabled()
        await expect(ClientUrl.urlInput).toHaveValue(ClientUrl.emptyValue)

        await ClientUrl.submitClient()
        await expect(ClientUrl.createClientForm).not.toBeDisplayed()
        await ClientUrl.searchClient(firstClient)
        await expect(ClientUrl.clientRow(firstClient)).toBeDisplayed()
        await ClientUrl.openClientInformation(firstClient)
        await expect(ClientUrl.savedClientNameInput).toHaveValue(firstClient)
        await expect(ClientUrl.savedUrlInput).toHaveValue(ClientUrl.emptyValue)

        await ClientUrl.returnToClients()
        await expect(ClientUrl.clientsSearchInput).toBeDisplayed()
        await ClientUrl.openCreateClient()
        await expect(ClientUrl.createClientForm).toBeDisplayed()

        const secondClient = await ClientUrl.enterClientName()
        expect(secondClient).not.toBe(firstClient)
        await expect(ClientUrl.clientNameInput).toHaveValue(secondClient)
        await expect(ClientUrl.submitCreateClientButton).toBeEnabled()

        const url = ClientUrl.generateUrl()
        await ClientUrl.enterUrl(url)
        await expect(ClientUrl.urlInput).toHaveValue(url)
        await expect(ClientUrl.urlValidationError).not.toBeDisplayed()
        await expect(ClientUrl.submitCreateClientButton).toBeEnabled()

        await ClientUrl.submitClient()
        await expect(ClientUrl.createClientForm).not.toBeDisplayed()
        await ClientUrl.searchClient(secondClient)
        await expect(ClientUrl.clientRow(secondClient)).toBeDisplayed()
        await ClientUrl.openClientInformation(secondClient)
        await expect(ClientUrl.savedClientNameInput).toHaveValue(secondClient)
        await expect(ClientUrl.savedUrlInput).toHaveValue(url)
    })
})
