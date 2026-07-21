# Interactive Trip Planner (Grok Plugin)

Grok 可用的交互式旅行规划技能：确认旅行方向 → 找地点 → 排每日路线 → 生成可点击动态地图 → 在地图中调整后请 Grok 重新安排。

## 安装

### 从 GitHub（推荐）

```bash
grok plugin install zcpua/interactive-trip-planner-grok --trust
grok plugin enable interactive-trip-planner
```

### 从本地路径

```bash
grok plugin install /path/to/interactive-trip-planner-grok --trust
grok plugin enable interactive-trip-planner
```

安装后可用：

- 斜杠命令：`/interactive-trip-planner`
- 自然语言：例如「帮我规划一趟西葡旅行并做交互地图」

## 验证

```bash
grok plugin validate .
grok inspect
```

## 结构

```text
.grok-plugin/plugin.json
skills/interactive-trip-planner/
  SKILL.md
  references/
  assets/          # 欧洲公开地图母版与样例
```

## 与 RedSkill / Codex 版差异

- 文案与闭环改为 **Grok**（「请 Grok 重新安排」）
- 以 Grok Plugin 形式发布，可用 `grok plugin install` 安装

## 许可

MIT
