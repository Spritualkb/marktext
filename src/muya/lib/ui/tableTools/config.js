import { t } from 'common/ui/translation'

export const toolList = {
  left: [{
    label: t('Insert Row Above'),
    action: 'insert',
    location: 'previous',
    target: 'row'
  }, {
    label: t('Insert Row Below'),
    action: 'insert',
    location: 'next',
    target: 'row'
  }, {
    label: t('Remove Row'),
    action: 'remove',
    location: 'current',
    target: 'row'
  }],
  bottom: [{
    label: t('Insert Column Left'),
    action: 'insert',
    location: 'left',
    target: 'column'
  }, {
    label: t('Insert Column Right'),
    action: 'insert',
    location: 'right',
    target: 'column'
  }, {
    label: t('Remove Column'),
    action: 'remove',
    location: 'current',
    target: 'column'
  }]
}
