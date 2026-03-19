import { app } from 'electron'
import { t } from 'common/ui/translation'
import { showAboutDialog } from '../actions/help'
import * as actions from '../actions/marktext'

// macOS only menu.

export default function (keybindings) {
  return {
    label: 'MarkText 中文版',
    submenu: [{
      label: '关于 MarkText 中文版',
      click (menuItem, focusedWindow) {
        showAboutDialog(focusedWindow)
      }
    }, {
      label: t('Check for updates...'),
      click (menuItem, focusedWindow) {
        actions.checkUpdates(focusedWindow)
      }
    }, {
      label: t('Preferences'),
      accelerator: keybindings.getAccelerator('file.preferences'),
      click () {
        actions.userSetting()
      }
    }, {
      type: 'separator'
    }, {
      label: t('Services'),
      role: 'services',
      submenu: []
    }, {
      type: 'separator'
    }, {
      label: '隐藏 MarkText 中文版',
      accelerator: keybindings.getAccelerator('mt.hide'),
      click () {
        actions.osxHide()
      }
    }, {
      label: t('Hide Others'),
      accelerator: keybindings.getAccelerator('mt.hide-others'),
      click () {
        actions.osxHideAll()
      }
    }, {
      label: t('Show All'),
      click () {
        actions.osxShowAll()
      }
    }, {
      type: 'separator'
    }, {
      label: '退出 MarkText 中文版',
      accelerator: keybindings.getAccelerator('file.quit'),
      click: app.quit
    }]
  }
}
