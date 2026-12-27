# Design Skills

A collection of website design systems packaged as reusable agent skills. Each skill pairs practical design rules with the tokens and component examples behind them. Use a skill to build a new interface in a familiar visual style or review an existing one for consistency.

## Collection

| Skill | Source | Visual language | References |
| --- | --- | --- | --- |
| [Movavika](movavika-design/SKILL.md) | [Homepage](https://www.movavika.ru/) | Split video hero, pill actions, product carousel and template filters | [Offline editor](movavika-design/references/demo.html) · [Design report](movavika-design/references/movavika-ru-design-language.md) · [Token preview](movavika-design/references/movavika-ru-preview.html) · [All exports](movavika-design/references/) |
| [SIELOM.WEB](sielom-web-design/SKILL.md) | [Homepage](https://sielom-web.ru/) | Ruled ink background, sketch poster, schedule dialog and moving portraits | [Offline workshops](sielom-web-design/references/demo.html) · [Design report](sielom-web-design/references/sielom-web-ru-design-language.md) · [Token preview](sielom-web-design/references/sielom-web-ru-preview.html) · [All exports](sielom-web-design/references/) |
| [Среда](sr3da-design/SKILL.md) | [Homepage](https://sr3da.ru/) | Midnight panels, tight display type, mint gradient actions and blue glows | [Live example](sr3da-design/references/demo.html) · [Design report](sr3da-design/references/sr3da-ru-design-language.md) · [Token preview](sr3da-design/references/sr3da-ru-preview.html) · [All exports](sr3da-design/references/) |

## Use a skill

Point your agent to the skill's `SKILL.md` and describe the interface, target framework, and content. For example:

> Use movavika-design/SKILL.md to build a responsive product card in React. Use the React theme for spacing and colors. Include a primary download button and a secondary purchase action.

Open [demo.html](movavika-design/references/demo.html) locally to try **Кадрика**, a fictional video editor landing page built with Movavika. Play the example or open a local video, adjust the image and save a frame. The page works offline and uses system fonts when Aeroport or normalidad-ultraextended is unavailable.

Use the token preview to inspect individual styles. For implementation, choose the export that fits your project, such as CSS custom properties, Tailwind, React, shadcn/ui, DTCG tokens, or Figma variables.

## Add a design

Give the agent a public URL and a skill name. The [collection instructions](AGENTS.md) describe how to extract the page, check the exports, and add the skill to this table.
