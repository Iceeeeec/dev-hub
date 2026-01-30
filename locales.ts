/**
 * 标题: Locales
 * 说明: 国际化语言配置文件
 * 时间: 2026-01-14
 * @author: zhoujunyu
 */

export const resources = {
  en: {
    sidebar: {
      general: "General",
      dashboard: "Dashboard",
      monitoring: "Monitoring",
      tools: "Tools",
      apiKeys: "API Keys",
      myNotes: "My Notes",
      about: "About",
      authorProfile: "Author Profile",
      settings: "Settings",
      adminLogin: "Admin Login",
      changePassword: "Change Password",
      logout: "Logout",
      authorInfo: "Author Info"
    },
    topbar: {
      searchPlaceholder: "Search websites...",
      newProject: "Add Website",
      command: "⌘K"
    },
    filters: {
      all: "All Websites",
      online: "Online",
      idle: "Maintenance",
      error: "Issues",
      codeonly: "Code Only"
    },
    status: {
      Online: "Online",
      Idle: "Maint.",
      Error: "Down",
      CodeOnly: "Code Only"
    },
    actions: {
      "Visit": "Visit",
      "Analyze": "Analyze",
      "Details": "Details",
      "Check": "Check",
      "Manage": "Manage",
      "edit": "Edit",
      "delete": "Delete",
      "share": "Share",
      "shareSuccess": "Link copied to clipboard!"
    },
    common: {
      confirm: "Confirm",
      cancel: "Cancel",
      warning: "Warning",
      deleteConfirmTitle: "Delete Project",
      deleteConfirmMessage: "Are you sure you want to delete \"{name}\"? This action cannot be undone.",
      delete: "Delete",
      deleted: "Project deleted successfully",
      shared: "Shared successfully"
    },
    detail: {
      back: "Back to Dashboard",
      about: "About Project",
      stack: "Tech Stack",
      resources: "Resources",
      metadata: "Metadata",
      created: "Created",
      updated: "Last Updated",
      visit: "Visit Website",
      source: "View Source Code"
    },
    share: {
      title: "Share Project",
      copy: "Copy",
      copied: "Copied!",
      website: "Website",
      repo: "Repository",
      desc: "Share these links with your team or community."
    },
    empty: {
      title: "Add your first website",
      subtitle: "Add a website to monitor its status and quick access."
    },
    author: {
      role: "Java Backend Developer",
      location: "Chongqing, China",
      email: "1454131533@qq.com",
      aboutTitle: "About Me",
      aboutText: "I'm a Java backend developer with 3 years of experience and 2 internships. I specialize in Java ecosystem (Spring Boot, Spring Cloud, MyBatis), DevOps (Docker, K8S, Jenkins), and have some frontend experience with Vue and React.",
      skillsTitle: "Tech Stack",
      connectTitle: "Connect",
      stats: {
        experience: "Years Exp",
        internships: "Internships",
        contributions: "Contributions"
      }
    },
    settings: {
      title: "System Settings",
      appearance: "Appearance",
      appearanceDesc: "Customize the look and feel of the interface.",
      notifications: "Notifications",
      notificationsDesc: "Manage how you receive alerts and updates.",
      emailAlerts: "Email Alerts",
      pushNotifications: "Push Notifications",
      data: "Data & Privacy",
      dataDesc: "Manage your local data and cache preferences.",
      clearCache: "Clear App Cache",
      clearCacheDesc: "Reset local storage and reload the application.",
      clearButton: "Clear Data",
      about: "About",
      version: "Version",
      build: "Build",
      cleared: "Cache cleared successfully"
    },
    addProject: {
      title: "Add New Website",
      editTitle: "Edit Website",
      name: "Website Name",
      namePlaceholder: "e.g. My Awesome Blog",
      description: "Description",
      descPlaceholder: "Detailed description of your website...",
      summary: "Summary",
      summaryPlaceholder: "Brief summary for card display...",
      status: "Status",
      icon: "Icon",
      repoUrl: "Repository URL",
      repoUrlPlaceholder: "https://github.com/username/project",
      siteUrl: "Website URL",
      siteUrlPlaceholder: "https://example.com",
      cancel: "Cancel",
      add: "Add Website",
      save: "Save Changes"
    },
    auth: {
      title: "Administrator Login",
      password: "Password",
      placeholder: "Enter admin password",
      login: "Login",
      cancel: "Cancel",
      error: "Incorrect password"
    },
    changePassword: {
      title: "Change Password",
      oldPassword: "Current Password",
      oldPasswordPlaceholder: "Enter current password",
      newPassword: "New Password",
      newPasswordPlaceholder: "Enter new password",
      confirmPassword: "Confirm Password",
      confirmPasswordPlaceholder: "Enter new password again",
      cancel: "Cancel",
      save: "Save",
      saving: "Saving...",
      success: "Password changed successfully!",
      errorOldPassword: "Current password is incorrect",
      errorMismatch: "New passwords do not match",
      errorMinLength: "Password must be at least 4 characters",
      errorFailed: "Failed to change password"
    }
  },
  zh: {
    sidebar: {
      general: "常规功能",
      dashboard: "仪表盘",
      monitoring: "监控中心",
      tools: "实用工具",
      apiKeys: "API 密钥",
      myNotes: "我的笔记",
      about: "关于",
      authorProfile: "作者简介",
      settings: "系统设置",
      adminLogin: "管理员登录",
      changePassword: "修改密码",
      logout: "退出登录",
      authorInfo: "作者信息"
    },
    topbar: {
      searchPlaceholder: "搜索网站...",
      newProject: "添加网站",
      command: "⌘K"
    },
    filters: {
      all: "全部网站",
      online: "运行中",
      idle: "维护中",
      error: "异常",
      codeonly: "仅代码"
    },
    status: {
      Online: "运行中",
      Idle: "维护中",
      Error: "异常",
      CodeOnly: "仅代码"
    },
    actions: {
      "Visit": "访问",
      "Analyze": "分析",
      "Details": "详情",
      "Check": "检查",
      "Manage": "管理",
      "edit": "编辑",
      "delete": "删除",
      "share": "分享",
      "shareSuccess": "链接已复制到剪贴板！"
    },
    common: {
      confirm: "确认",
      cancel: "取消",
      warning: "警告",
      deleteConfirmTitle: "删除项目",
      deleteConfirmMessage: "确定要删除 \"{name}\" 吗？此操作无法撤销。",
      delete: "删除",
      deleted: "项目删除成功",
      shared: "分享成功"
    },
    detail: {
      back: "返回仪表盘",
      about: "项目介绍",
      stack: "技术栈",
      resources: "相关资源",
      metadata: "元数据",
      created: "创建时间",
      updated: "最后更新",
      visit: "访问网站",
      source: "查看源码"
    },
    share: {
      title: "分享项目",
      copy: "复制",
      copied: "已复制！",
      website: "网站地址",
      repo: "代码仓库",
      desc: "与您的团队或社区分享这些链接。"
    },
    empty: {
      title: "添加第一个网站",
      subtitle: "添加一个网站以进行状态监控和快速访问。"
    },
    author: {
      role: "Java 后端开发工程师",
      location: "中国，重庆",
      email: "1454131533@qq.com",
      aboutTitle: "关于我",
      aboutText: "我是一名拥有3年经验、2段实习经历的 Java 后端开发者。专注于 Java 生态（Spring Boot、Spring Cloud、MyBatis）、DevOps（Docker、K8S、Jenkins），也有一定的前端开发经验（Vue、React）。",
      skillsTitle: "技术栈",
      connectTitle: "联系方式",
      stats: {
        experience: "年经验",
        internships: "段实习",
        contributions: "次贡献"
      }
    },
    settings: {
      title: "系统设置",
      appearance: "外观设置",
      appearanceDesc: "自定义界面的外观和感觉。",
      notifications: "通知设置",
      notificationsDesc: "管理接收警报和更新的方式。",
      emailAlerts: "邮件提醒",
      pushNotifications: "推送通知",
      data: "数据与隐私",
      dataDesc: "管理本地数据和缓存偏好。",
      clearCache: "清除应用缓存",
      clearCacheDesc: "重置本地存储并重新加载应用。",
      clearButton: "清除数据",
      about: "关于",
      version: "版本",
      build: "构建号",
      cleared: "缓存清除成功"
    },
    addProject: {
      title: "添加新网站",
      editTitle: "编辑网站",
      name: "网站名称",
      namePlaceholder: "例如：我的个人博客",
      description: "详细描述",
      descPlaceholder: "详细描述您的网站...",
      summary: "摘要",
      summaryPlaceholder: "简要描述，显示在卡片中...",
      status: "状态",
      icon: "图标",
      repoUrl: "代码仓库地址",
      repoUrlPlaceholder: "https://github.com/username/project",
      siteUrl: "网站地址",
      siteUrlPlaceholder: "https://example.com",
      cancel: "取消",
      add: "添加网站",
      save: "保存更改"
    },
    auth: {
      title: "管理员登录",
      password: "密码",
      placeholder: "输入管理员密码",
      login: "登录",
      cancel: "取消",
      error: "密码错误"
    },
    changePassword: {
      title: "修改密码",
      oldPassword: "当前密码",
      oldPasswordPlaceholder: "输入当前密码",
      newPassword: "新密码",
      newPasswordPlaceholder: "输入新密码",
      confirmPassword: "确认密码",
      confirmPasswordPlaceholder: "再次输入新密码",
      cancel: "取消",
      save: "保存",
      saving: "保存中...",
      success: "密码修改成功！",
      errorOldPassword: "当前密码错误",
      errorMismatch: "两次输入的新密码不一致",
      errorMinLength: "密码长度至少需要4位",
      errorFailed: "密码修改失败"
    }
  }
};