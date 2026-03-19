import preferences from '../../../src/renderer/store/preferences'
import {
  fileSortByOptions,
  languageOptions,
  titleBarStyleOptions
} from '../../../src/renderer/prefComponents/general/config'
import { normalizeLanguage, t } from 'common/ui/translation'

describe('UI localization', () => {
  it('defaults the UI language to simplified Chinese', () => {
    expect(preferences.state.language).to.equal('zh-CN')
    expect(normalizeLanguage()).to.equal('zh-CN')
  })

  it('translates common UI labels to Chinese', () => {
    expect(t('Save')).to.equal('保存')
    expect(t('Open Folder...')).to.equal('打开文件夹...')
    expect(t('Select an option')).to.equal('请选择一个选项')
    expect(t('Unknown Label')).to.equal('Unknown Label')
  })

  it('localizes general preference option labels', () => {
    expect(languageOptions).to.deep.equal([
      { label: '简体中文', value: 'zh-CN' },
      { label: '英文', value: 'en' }
    ])
    expect(titleBarStyleOptions[0].label).to.equal('自定义')
    expect(fileSortByOptions[0].label).to.equal('创建时间')
  })
})
