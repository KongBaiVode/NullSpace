export interface CategoryDefinition {
  text: string
  /** 相对于 doc/posts 的目录路径 */
  directory: string
  description?: string
  children?: CategoryDefinition[]
}

export const categories = [
  {
    text: 'Git',
    directory: 'Git',
    description:
      '从仓库创建、提交和版本回退，到远程协作、分支管理与 Cherry-pick，记录 Git 日常开发中的常用操作。'
  },
  {
    text: 'Unity',
    directory: 'Unity',
    description: '记录 Unity 引擎学习与项目实践，按框架、热更新、图形学等主题持续整理。',
    children: [
      {
        text: '框架',
        directory: 'Unity/框架',
        children: [
          { text: '单例', directory: 'Unity/框架/单例' },
          { text: 'QFramework', directory: 'Unity/框架/QFramework' }
        ]
      },
      { text: '热更新', directory: 'Unity/热更新' },
      { text: '设计模式', directory: 'Unity/设计模式' },
      { text: '数据工程', directory: 'Unity/数据工程' },
      { text: '图形学', directory: 'Unity/图形学' },
      { text: '网络', directory: 'Unity/网络' },
      { text: 'UI系统', directory: 'Unity/UI系统' }
    ]
  },
  {
    text: '编程语言',
    directory: '编程语言',
    description: '整理 C#、Lua 等编程语言的基础知识、语言特性与工程实践。',
    children: [
      { text: 'C#', directory: '编程语言/CSharp' },
      { text: 'Lua', directory: '编程语言/Lua' }
    ]
  }
] satisfies CategoryDefinition[]
