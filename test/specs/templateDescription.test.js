import { expect } from '@wdio/globals'
import TemplateDescription from '../pageobjects/templateDescription.js'

describe('TheCaseWork Template Description', () => {
    beforeEach(async () => {
        await TemplateDescription.openWebsite()
        await TemplateDescription.openCaseTemplates()
        await expect(TemplateDescription.caseTemplatesTab).toHaveAttribute('aria-selected', 'true')
        await expect(TemplateDescription.newTemplateButton).toBeDisplayed()
        await TemplateDescription.openNewTemplate()
        await expect(TemplateDescription.templateForm).toBeDisplayed()
        await expect(TemplateDescription.descriptionInput).toBeDisplayed()
    })

    it('should require a template description and accept different character types', async () => {
        const name = await TemplateDescription.enterTemplateName()
        await expect(TemplateDescription.templateNameInput).toHaveValue(name)
        await expect(TemplateDescription.descriptionInput).toHaveValue(TemplateDescription.emptyValue)
        await expect(TemplateDescription.saveTemplateButton).toBeDisabled()

        for (const description of TemplateDescription.generateDescriptionInputs()) {
            await TemplateDescription.enterDescription(description)
            expect(await TemplateDescription.descriptionInput.getValue()).toBe(description)
            await expect(TemplateDescription.descriptionValidationError).not.toBeDisplayed()
            await expect(TemplateDescription.descriptionInput).not.toHaveAttribute('aria-invalid', 'true')
            await expect(TemplateDescription.saveTemplateButton).toBeEnabled()
        }
    })

    it('should enforce the description character limit and update the counter', async () => {
        const name = await TemplateDescription.enterTemplateName()
        await expect(TemplateDescription.templateNameInput).toHaveValue(name)
        await expect(TemplateDescription.descriptionCounter).toHaveText(TemplateDescription.counterText(0))

        const max = TemplateDescription.maxDescriptionLength
        const belowMax = TemplateDescription.generateText(max - 1)
        await TemplateDescription.enterDescription(belowMax)
        await expect(TemplateDescription.descriptionInput).toHaveValue(belowMax)
        await expect(TemplateDescription.descriptionCounter).toHaveText(TemplateDescription.counterText(belowMax.length))

        const character = TemplateDescription.generateText(1)
        const maxDescription = belowMax + character
        await TemplateDescription.addDescriptionCharacter(character)
        await expect(TemplateDescription.descriptionInput).toHaveValue(maxDescription)
        await expect(TemplateDescription.descriptionCounter).toHaveText(TemplateDescription.counterText(max))

        await TemplateDescription.addDescriptionCharacter(TemplateDescription.generateText(1))
        await expect(TemplateDescription.descriptionInput).toHaveValue(maxDescription)
        await expect(TemplateDescription.descriptionCounter).toHaveText(TemplateDescription.counterText(max))

        await TemplateDescription.deleteDescriptionCharacter()
        await expect(TemplateDescription.descriptionInput).toHaveValue(belowMax)
        await expect(TemplateDescription.descriptionCounter).toHaveText(TemplateDescription.counterText(max - 1))

        await TemplateDescription.clearDescription()
        await expect(TemplateDescription.descriptionInput).toHaveValue(TemplateDescription.emptyValue)
        await expect(TemplateDescription.descriptionCounter).toHaveText(TemplateDescription.counterText(0))
        await expect(TemplateDescription.descriptionValidationError).toBeDisplayed()
        await expect(TemplateDescription.descriptionValidationError).toHaveText(TemplateDescription.requiredDescriptionError)
        await expect(TemplateDescription.saveTemplateButton).toBeDisabled()

        const newDescription = TemplateDescription.generateText(TemplateDescription.sampleLength)
        await TemplateDescription.enterDescription(newDescription)
        await expect(TemplateDescription.descriptionInput).toHaveValue(newDescription)
        await expect(TemplateDescription.descriptionValidationError).not.toBeDisplayed()
        await expect(TemplateDescription.descriptionCounter).toHaveText(TemplateDescription.counterText(newDescription.length))
        await expect(TemplateDescription.saveTemplateButton).toBeEnabled()
    })

    it('should save the original description and update it with whitespace', async () => {
        const name = await TemplateDescription.enterTemplateName()
        await expect(TemplateDescription.templateNameInput).toHaveValue(name)

        const description = TemplateDescription.generateText(TemplateDescription.sampleLength)
        await TemplateDescription.enterDescription(description)
        await expect(TemplateDescription.descriptionInput).toHaveValue(description)
        await expect(TemplateDescription.descriptionValidationError).not.toBeDisplayed()
        const caseType = await TemplateDescription.selectExistingCaseType()
        await expect(TemplateDescription.caseTypeDropdown).toHaveText(caseType)
        await expect(TemplateDescription.saveTemplateButton).toBeEnabled()

        await TemplateDescription.saveTemplate()
        await TemplateDescription.returnToTemplates()
        await expect(TemplateDescription.templateRow(name)).toBeDisplayed()
        await expect(TemplateDescription.templateDescriptionCell(name)).toHaveText(description)
        await TemplateDescription.openTemplate(name)
        await expect(TemplateDescription.templateForm).toBeDisplayed()
        await expect(TemplateDescription.templateNameInput).toHaveValue(name)
        await expect(TemplateDescription.descriptionInput).toHaveValue(description)

        const whitespace = TemplateDescription.generateWhitespaceDescription()
        await TemplateDescription.enterDescription(whitespace)
        expect(await TemplateDescription.descriptionInput.getValue()).toBe(whitespace)
        await expect(TemplateDescription.descriptionValidationError).not.toBeDisplayed()
        await expect(TemplateDescription.saveTemplateButton).toBeEnabled()

        await TemplateDescription.saveTemplate()
        await TemplateDescription.returnToTemplates()
        await expect(TemplateDescription.templateRow(name)).toBeDisplayed()
        await expect(TemplateDescription.templateDescriptionCell(name)).toHaveText(TemplateDescription.emptyValue)
        await TemplateDescription.openTemplate(name)
        await expect(TemplateDescription.templateForm).toBeDisplayed()
        await expect(TemplateDescription.templateNameInput).toHaveValue(name)
        expect(await TemplateDescription.descriptionInput.getValue()).toBe(whitespace)
    })
})
