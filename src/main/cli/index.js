import path from 'path'
import { app } from 'electron'
import os from 'os'
import { isDirectory } from 'common/filesystem'
import parseArgs from './parser'
import { getPath } from '../utils'

const write = s => process.stdout.write(s)
const writeLine = s => write(s + '\n')

const cli = () => {
  let argv = process.argv.slice(1)
  if (process.env.NODE_ENV === 'development') {
    // Don't pass electron development arguments to MarkText and change user data path.
    argv = ['--user-data-dir', path.join(getPath('appData'), 'marktext-dev')]
  }

  const args = parseArgs(argv, true)
  if (args['--help']) {
    write(`用法：marktext [命令] [路径 ...]

  可用命令：

        --debug                   启用调试模式
        --safe                    禁用插件和其他用户配置
    -n, --new-window              在第二实例中打开新窗口
        --user-data-dir           更改用户数据目录
        --disable-gpu             禁用 GPU 硬件加速
        --disable-spellcheck      禁用内置拼写检查
    -v, --verbose                 输出详细日志
        --version                 显示版本信息
    -h, --help                    显示此帮助信息
`)
    process.exit(0)
  }

  if (args['--version']) {
    writeLine(`MarkText 中文版: ${global.MARKTEXT_VERSION_STRING}`)
    writeLine(`Node.js: ${process.versions.node}`)
    writeLine(`Electron: ${process.versions.electron}`)
    writeLine(`Chromium: ${process.versions.chrome}`)
    writeLine(`操作系统: ${os.type()} ${os.arch()} ${os.release()}`)
    process.exit(0)
  }

  // Check for portable mode and ensure the user data path is absolute. We assume
  // that the path is writable if not this lead to an application crash.
  if (!args['--user-data-dir']) {
    const portablePath = path.join(app.getAppPath(), '..', '..', 'marktext-user-data')
    if (isDirectory(portablePath)) {
      args['--user-data-dir'] = portablePath
    }
  } else {
    args['--user-data-dir'] = path.resolve(args['--user-data-dir'])
  }

  return args
}

export default cli
