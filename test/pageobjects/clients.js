import { $ } from '@wdio/globals'
import CaseWork from './casework.js'
import Login from './login.js'

export default class Clients extends CaseWork {

    clientNamePrefix = 'Automation Client'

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
        await Login.openSection(() => this.clientsButton)
    }

    async openCreateClient() {
        await this.createClientButton.waitForClickable()
        await this.createClientButton.click()
    }

    async enterClientName() {
        const name = this.generateUniqueName(this.clientNamePrefix)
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
        await this.clearField(field)
        await focusAfterClear.click()
    }
}
