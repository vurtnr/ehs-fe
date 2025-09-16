### 前端安装

```
# 安装依赖
pnpm install

# 运行项目
pnpm serve

# 打包发布
pnpm build


```

### git 提交规范（参考 angular 提交信息规范）

```
  - build：对构建系统或者外部依赖项进行了修改
  - ci：对CI配置文件或脚本进行了修改
  - docs：对文档进行了修改
  - feat：增加新的特征
  - fix：修复bug
  - pref：提高性能的代码更改
  - refactor：既不是修复bug也不是添加特征的代码重构
  - style：不影响代码含义的修改，比如空格、格式化、缺失的分号等
  - test：增加确实的测试或者矫正已存在的测试
```

### 目录结构

```
tianxing-boot
├─ build              # vite构建相关
├─ dist               # 打包dist
├─ mock               # mock服务
├─ public             # 静态资源
├─ src                # 源码
│  ├─ api             # 通用Api（包括系统设置）
│  ├─ assets          # 静态资源 包括icon，image，svg
│  ├─ components      # 公共组件
│  ├─ design          # 公共css目录
│  ├─ directives      # 全局指令
│  ├─ enums           # 公共枚举目录
│  ├─ hooks           # 全局自定义hook
│  ├─ layouts         # 全局Layout
│  ├─ locales         # 国际化
│  ├─ modules         # 相关业务模块开发目录
│  ├─ router          # 路由
│  ├─ settings        # 全局框架设置
│  ├─ store           # 全局store管理
│  ├─ utils           # 全局公共方法
│  └─ views           # 非业务相关页面
├─ types              # 类型声明
├─ .env.development    # 开发环境
├─ .env.production     # 生产环境
├─ tsconfig.json       # ts配置文件
├─ windi.config.js     # windicss配置文件
├─ README.md
└─ vite.config.js      # vite配置文件

```

### 技术栈

```
- vue3 (https://cn.vuejs.org/index.html)
- typescript4.6.3
- vue-router4.0.14 (https://router.vuejs.org/zh/)
- pinia2.0.12 (https://pinia.vuejs.org/)
- windicss (https://windicss.org/)
- antdv3.2.0 (https://antdv.com/components/overview/)
- antv g6 (https://g6.antv.antgroup.com/)
- vueuse8.3.0 (https://vueuse.org/)
- iconify (https://iconify.design/)
- [echats5](https://github.com/apache/echarts)
```

### 前端说明

- [vue-vben-admin](https://gitee.com/annsion/vue-vben-admin) - 基于该前端框架开发，不定期同步更新。
