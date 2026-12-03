# Проектные навыки Codex

| Источник | Коммит | Имена для вызова через $ |
|---|---|---|
| [anthropics](https://github.com/anthropics/skills/tree/6e83444ffacecd38b93d1be8381967de84a427f6) | `6e83444ffacecd38b93d1be8381967de84a427f6` | frontend-design |
| [pbakaus](https://github.com/pbakaus/impeccable/tree/f683f413c81e5a1adc58593897837bf3ad7af2b7) | `f683f413c81e5a1adc58593897837bf3ad7af2b7` | impeccable |
| [Leonxlnx](https://github.com/Leonxlnx/taste-skill/tree/73adb37611dbaf84d996d01131ab90f711947383) | `73adb37611dbaf84d996d01131ab90f711947383` | design-taste-frontend |
| [nextlevelbuilder](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/9ef93c0d87e466c23a5352ca0bc59f10c5fcca9f) | `9ef93c0d87e466c23a5352ca0bc59f10c5fcca9f` | ui-ux-pro-max |
| [vercel-labs](https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb) | `5a37a6329fbad3666c3207392a6a7c0110e92efb` | web-design-guidelines |
| [blader](https://github.com/blader/humanizer/tree/a32f24407364c74c812b43c15926d638bee1e072) | `a32f24407364c74c812b43c15926d638bee1e072` | humanizer |
| [hardikpandya](https://github.com/hardikpandya/stop-slop/tree/8da1f030185bdfe8471220585162991eaeb970e9) | `8da1f030185bdfe8471220585162991eaeb970e9` | stop-slop |
| [mattpocock](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643) | `fe3b143d813e0d9f0b22531e4e4c5f239745d643` | retro, writing-for-agents |
| [Jahrome907](https://github.com/Jahrome907/minecraft-agent-skills/tree/22fce5ac4bb0fd5b4bbe653848350558f7e6349a) | `22fce5ac4bb0fd5b4bbe653848350558f7e6349a` | minecraft-ci-release, minecraft-commands-scripting, minecraft-datapack, minecraft-essentials-ops, minecraft-imagegen, minecraft-modding, minecraft-multiloader, minecraft-plugin-dev, minecraft-resource-pack, minecraft-server-admin, minecraft-testing, minecraft-world-generation, minecraft-worldedit-ops |
| [AIKUSAN](https://github.com/AIKUSAN/minecraft-agent-skills-bundle/tree/6fdc6b3043932f6cec4d0a2d51630b19d220dc0d) | `6fdc6b3043932f6cec4d0a2d51630b19d220dc0d` | minecraft-permissions-admin, minecraft-crossplay-ops |
| [MrPippi](https://github.com/MrPippi/MJP-Paper-Skills/tree/f7126959b839867d78991b5ea10d07371e2c2f35) | `f7126959b839867d78991b5ea10d07371e2c2f35` | nms-attribute-modifier, nms-block-entity, nms-boss-event, nms-chunk-access, nms-custom-entity, nms-custom-menu, nms-data-component, nms-fake-player, nms-nbt-manipulation, nms-packet-interceptor, nms-packet-sender, nms-particle-effect, nms-player-profile, nms-reflection-bridge, nms-scoreboard, nms-version-adapter, paper-brigadier-command, paper-chest-gui, paper-client-side-effects, paper-combat-tag, paper-config-lang, paper-custom-recipes, paper-data-components, paper-datapack-bundling, paper-dialog-ui, paper-discord-bridge, paper-display-entities, paper-disposable-world, paper-economy-ledger, paper-embedded-http, paper-folia-scheduler, paper-menu-type-gui, paper-packetevents-filter, paper-registry-events, paper-safe-teleport, paper-service-api, paper-softdepend-hook, paper-sqlite-repository, paper-world-clock |
 
Для дизайна начните с ui-ux-pro-max для требований и доступности. Для реализации выберите frontend-design (свободное визуальное направление), design-taste-frontend (композиция и подача) или impeccable (контекст проекта и детали интерфейса). Завершите ревью через web-design-guidelines. При открытии HTML-превью UI/UX Pro Max браузер может загрузить Google Fonts.

Impeccable взят из официальной текстовой сборки для Codex с семью справочниками. Taste взят из официальной архивной версии без скриптов. Его необязательный agents/openai.yaml с настройкой MCP исключён. writing-for-agents нужен для первого шага retro. Для Paper/NMS исправлены пути между каталогами после размещения на одном уровне.

Пропуски: mattlennon/git-archaeology (`70850e5ccad56c356b745e5f1fdd13feaca76ad8`) — не найдено разрешение на распространение. minecraft-bot-qa из указанной ревизии AIKUSAN — при установленном Laya модуль оценки по умолчанию вызывает загрузчик модели Hugging Face; комплект также содержит управляемого по HTTP игрового бота.
