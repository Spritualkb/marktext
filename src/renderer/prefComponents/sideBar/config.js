import { t } from 'common/ui/translation'
import GeneralIcon from '@/assets/icons/pref_general.svg'
import EditorIcon from '@/assets/icons/pref_editor.svg'
import MarkdownIcon from '@/assets/icons/pref_markdown.svg'
import ThemeIcon from '@/assets/icons/pref_theme.svg'
import ImageIcon from '@/assets/icons/pref_image.svg'
import SpellIcon from '@/assets/icons/pref_spellcheck.svg'
import KeyBindingIcon from '@/assets/icons/pref_key_binding.svg'

import preferences from '../../../main/preferences/schema'

export const category = [{
  name: t('General'),
  label: 'general',
  icon: GeneralIcon,
  path: '/preference/general'
}, {
  name: t('Editor'),
  label: 'editor',
  icon: EditorIcon,
  path: '/preference/editor'
}, {
  name: t('Markdown'),
  label: 'markdown',
  icon: MarkdownIcon,
  path: '/preference/markdown'
}, {
  name: t('Spelling'),
  label: 'spelling',
  icon: SpellIcon,
  path: '/preference/spelling'
}, {
  name: t('Theme'),
  label: 'theme',
  icon: ThemeIcon,
  path: '/preference/theme'
}, {
  name: t('Image'),
  label: 'image',
  icon: ImageIcon,
  path: '/preference/image'
}, {
  name: t('Key Bindings'),
  label: 'keybindings',
  icon: KeyBindingIcon,
  path: '/preference/keybindings'
}]

export const searchContent = Object.keys(preferences).map(k => {
  const { description, enum: emums } = preferences[k]
  let [categoryName, preference] = description.split('--')
  const label = categoryName.toLowerCase()
  const categoryItem = category.find(c => c.label === label)
  const localizedCategory = categoryItem ? categoryItem.name : t(categoryName)
  let localizedPreference = t(preference)
  if (Array.isArray(emums)) {
    localizedPreference += ` ${t('Optional values')}: ${emums.join(', ')}`
  }
  return {
    label,
    category: localizedCategory,
    preference: localizedPreference
  }
})
  .filter(({ label }) => category.some(c => c.label === label))
