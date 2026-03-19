const fs = require('fs')
const path = require('path')
const { execFileSync } = require('child_process')

const repoRoot = path.resolve(__dirname, '..')
const pkg = JSON.parse(fs.readFileSync(path.join(repoRoot, 'package.json'), 'utf8'))

const getArg = flag => {
  const index = process.argv.indexOf(flag)
  return index >= 0 ? process.argv[index + 1] : undefined
}

const timestamp = () => {
  const now = new Date()
  const pad = value => String(value).padStart(2, '0')
  return `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`
}

const runGit = (args, options = {}) => {
  return execFileSync('git', args, {
    cwd: repoRoot,
    encoding: 'utf8',
    stdio: 'pipe',
    ...options
  }).trim()
}

const remote = getArg('--remote') || 'origin'
const branch = getArg('--branch') || `release-v${pkg.version}-zh-cn-${timestamp()}`

const status = runGit(['status', '--porcelain'])
if (status) {
  console.error('工作区必须是干净的，请先提交或暂存当前改动后再执行发布。')
  process.exit(1)
}

try {
  runGit(['show-ref', '--verify', '--quiet', `refs/heads/${branch}`])
  console.error(`本地分支已存在：${branch}`)
  process.exit(1)
} catch (error) {
  // Branch does not exist.
}

console.log(`创建发布分支：${branch}`)
execFileSync('git', ['checkout', '-b', branch], { cwd: repoRoot, stdio: 'inherit' })

console.log(`推送到 ${remote}/${branch}，将触发 GitHub Actions 自动打包发布。`)
execFileSync('git', ['push', '-u', remote, branch], { cwd: repoRoot, stdio: 'inherit' })

console.log(`发布分支已推送：${remote}/${branch}`)
