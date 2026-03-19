<template>
  <div class="pref-cb-legal-notices">
    <el-checkbox v-model="uploaderService.agreedToLegalNotices"></el-checkbox>
    <span>
      使用 {{ uploaderService.name }} 即表示你同意 {{ uploaderService.name }} 的
      <span class="link" @click="openUrl(uploaderService.privacyUrl)">隐私声明</span>
      和
      <span class="link" @click="openUrl(uploaderService.tosUrl)">服务条款</span>。
      <span v-if="!uploaderService.isGdprCompliant">由于 GDPR 问题，该服务无法在欧洲使用。</span>
    </span>
  </div>
</template>

<script>
import { shell } from 'electron'

export default {
  data () {
    return {}
  },
  props: {
    uploaderService: Object
  },
  methods: {
    openUrl (link) {
      if (link) {
        shell.openExternal(link)
      }
    }
  }
}
</script>

<style>
.pref-cb-legal-notices {
  border: 1px solid transparent;
  padding: 3px 5px;
  & .el-checkbox {
    margin-right: 0;
  }
}
</style>
