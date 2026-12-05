---
name: add-golden-thought
description: Use when the user submits a golden thought (złota myśl) for the Programista na wsi homepage, including messages like "Złota myśl:" or "Dodaj złotą myśl" followed by the quote.
---

# Add a golden thought

1. Read the repository's `AGENTS.md` and `data/golden-thoughts.yaml`.
2. Take the quote from the user's message. Remove the request label and any quotation marks that only enclose the entire quote. Preserve the wording, punctuation, and internal quotation marks unless the user asks for an edit. Ask for the text if the message gives no quote.
3. If the same text is already in the list, report the duplicate. Otherwise append it as one string under the YAML `thoughts` key, preserving the existing entries and their order. Quote or escape special characters and preserve any intended line breaks.
4. Parse the YAML and check that the new entry matches the submitted text. Review the diff before committing and follow the repository's commits skill.
