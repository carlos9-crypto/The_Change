# 🧠 Decision Log

## ¿Qué es esto?

Architecture Decision Records (ADR). Documentación de **por qué** tomé cada decisión técnica.

## Por qué es importante

> "El código te dice QUÉ se hizo. El Decision Log te dice POR QUÉ se hizo."

## Estructura de cada ADR

```markdown
# [Título de la Decisión]

## 🧐 Contexto
¿Qué problema estamos resolviendo?

## ⚖️ Opciones Consideradas
| Opción | Pros | Contras |
|--------|------|---------|

## ✅ Decisión
[Qué decidimos y por qué]

## 📈 Consecuencias
### Positivas
### Negativas (Tradeoffs)

## 🔗 Recursos


---

### `content/01-decision-log/ADR-001-template.md`
```markdown
---
id: ADR-001
title: [Título de la decisión]
status: [Proposed | Accepted | Deprecated]
date: YYYY-MM-DD
tags: [tag1, tag2]
---

# [Título de la Decisión]

## 🧐 Contexto
<!-- ¿Qué problema estamos resolviendo? -->

## 🎯 Objetivo
<!-- ¿Qué queremos lograr? -->

## ⚖️ Opciones Consideradas
| Opción | Pros | Contras |
|--------|------|---------|
| A | ... | ... |
| B | ... | ... |

## ✅ Decisión
<!-- Qué decidimos y por qué -->

## 📈 Consecuencias
### Positivas
- ...

### Negativas (Tradeoffs)
- ...

## 🔗 Recursos
- [Link relevante 1]
- [Link relevante 2]

## 📝 Notas de Implementación
<!-- Detalles técnicos si aplica -->