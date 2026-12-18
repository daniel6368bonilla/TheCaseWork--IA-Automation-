import { browser } from '@wdio/globals'

export default class CaseWork {
    openWebsite() {
        return browser.url('/')
    }
}