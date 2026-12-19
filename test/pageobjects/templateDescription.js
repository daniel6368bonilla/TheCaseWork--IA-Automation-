import { $, $$, browser } from '@wdio/globals'
import { Key } from 'webdriverio'
import CaseWork from './casework.js'
import Login from './login.js'

class TemplateDescription extends CaseWork {

    templateNamePrefix = 'Template Validation'
    maxDescriptionLength = 200
    requiredDescriptionError = 'Template Description is a required field.'

    get templatesButton() {
        return $('[data-testid="vert-nav-templates"]')
    }

    get caseTemplatesTab() {
        return $('[data-testid="tab-templates-caseTemplates"]')
    }

    get newTemplateButton() {
        return $('[data-testid="case-templates-new-template-button"]')
    }

    get templateForm() {
        return $('label=Add/Edit Case Template')
    }

    get backToTemplatesButton() {
        return $('[data-testid="back-to-case-templates-button"]')
    }

    get templateNameInput() {
        return $('[data-testid="edit-case-template-name-input"]')
    }

    get descriptionInput() {
        return $('[data-testid="edit-case-template-description-input"]')
    }

    get descriptionCounter() {
        return $('.fui-Field:has([data-testid="edit-case-template-description-input"]) .fui-Field__hint')
    }

    get descriptionValidationError() {
        return $('.fui-Field:has([data-testid="edit-case-template-description-input"]) [role="alert"]')
    }

    get saveTemplateButton() {
        return $('[data-testid="edit-case-template-save-button"]')
    }

    get caseTypeDropdown() {
        return $('[data-testid="case-type-combobox"]')
    }

    get existingCaseTypeOptions() {
        return $$('[data-testid^="case-type-combobox-"][data-testid$="-option"]:not([data-testid="case-type-combobox-+add-new-case-type-option"])')
    }

    get editTemplateMenuOption() {
        return $('[data-testid="custom-data-table-context-menu-item-Edit"]')
    }

    templateRow(name) {
        return $(`//*[@role="row"][./*[@role="gridcell"][1][normalize-space(.)="${name}"]]`)
    }

    templateDescriptionCell(name) {
        return this.templateRow(name).$('[role="gridcell"]:nth-child(3)')
    }

    async openCaseTemplates() {
        await Login.openSection(() => this.templatesButton)
        await this.caseTemplatesTab.waitForClickable()
        await this.caseTemplatesTab.click()
    }

    async openNewTemplate() {
        await this.newTemplateButton.waitForClickable()
        await this.newTemplateButton.click()
    }

    async enterTemplateName() {
        const name = this.generateUniqueName(this.templateNamePrefix)
        await this.templateNameInput.setValue(name)
        return name
    }

    async selectExistingCaseType() {
        await this.caseTypeDropdown.click()
        await browser.waitUntil(async () => (await this.existingCaseTypeOptions).length > 0)
        const options = await this.existingCaseTypeOptions
        const type = await options[0].getText()
        await options[0].click()
        return type
    }

    generateDescriptionInputs() {
        return [
            this.generateText(1),
            this.generateText(this.sampleLength, this.digits),
            this.specialCharacters,
            this.generateText(this.sampleLength, this.accentedLetters),
            this.generateText(this.sampleLength) + '\n' + this.generateText(this.sampleLength)
        ]
    }

    generateWhitespaceDescription() {
        return ' '.repeat(this.sampleLength)
    }

    counterText(length) {
        return `${length} / ${this.maxDescriptionLength}`
    }

    async enterDescription(value) {
        await this.descriptionInput.setValue(value)
        await this.templateNameInput.click()
    }

    async addDescriptionCharacter(character) {
        await this.descriptionInput.addValue(character)
    }

    async deleteDescriptionCharacter() {
        await browser.keys(Key.Backspace)
    }

    async clearDescription() {
        await this.clearField(this.descriptionInput)
        await this.templateNameInput.click()
    }

    async saveTemplate() {
        await this.saveTemplateButton.click()
    }

    async returnToTemplates() {
        await this.backToTemplatesButton.click()
    }

    async openTemplate(name) {
        await browser.refresh()
        await this.caseTemplatesTab.waitForClickable()
        await this.caseTemplatesTab.click()
        await this.templateRow(name).waitForDisplayed()
        await this.templateRow(name).$('button[aria-label="More items"]').click()
        await this.editTemplateMenuOption.waitForClickable()
        await this.editTemplateMenuOption.click()
    }
}

export default new TemplateDescription()
