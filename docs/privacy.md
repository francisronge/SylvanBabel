---
description: What happens to the sentences you type
---

# Privacy

## Your sentences are kept permanently

Do not type personal information. Babel keeps every sentence you submit and its result, even if parsing fails. It stores them permanently for research and may publish them.

The archive leaves out your IP address, browser ID and pickup ticket. Babel has no account history it can use to find and delete your submissions. The words you enter can still identify you.

No accounts, ads, or analytics.

## Who sees your sentence

- **Anthropic:** Claude generates your tree. Anthropic keeps your sentence up to 30 days, or longer if it breaks [Anthropic's rules](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data).
- **Vercel:** Hosts the site and parse server.
- **Upstash:** Holds temporary usage counts and parses waiting for pickup.
- **Cloudflare:** Stores the permanent research archive.

## What stays in your browser

Your Library lives only in this browser: saved analyses, titles, notes, galleries, and recently deleted trees. A full backup includes all of them. Keep backup files private.

Clearing site data can erase your Library, even with persistent storage. Safari, and every browser on iPhone or iPad, erases it after seven days of use without visiting Babel.

While Babel generates a tree, this browser saves the sentence so it can collect the tree if you close the page. It forgets the sentence once the tree is saved or fails, or on your next visit after a day.

## Sharing and exports

Sharing is optional. A share link or file includes the sentence, your chosen analysis (its Replay and visible tree notes), the model, and the day it answered. Hidden tree notes, version history, your book note, title, gallery, other analyses, and the original model response stay private.

A share link puts the tree after `#`, which your browser never sends to Babel. Anyone with the link or file can read, save, and forward it. Links can stay in browser history, the clipboard, or messaging apps.

Your browser makes exports locally. The file name includes the sentence. Turning on credit adds the model and date to the image or recording when available.

## Daily limits and local search

When you submit a sentence, Babel sets a temporary first-party cookie with a random ID so browsers on one network get separate daily limits. It expires at midnight UTC and goes only to Babel's parse endpoint. Without cookies, browsers on one network share one limit.

Upstash stores counts under hashes of the cookie ID and your network address for up to two days. It also holds a started parse and its finished result under random names for a day, so your browser can collect them. The research archive uses a separate record ID to avoid saving the same result twice. Early records reused the random result ID and kept a run ID. Those IDs refer to a single parse.

Library search runs in this browser. For faster repeat searches, Babel can store a local list of node labels and relation names for each unedited analysis. Some labels include words from the sentence. Backups skip these lists, and Babel deletes each one when you permanently erase the last copy of its analysis.

## Who runs Babel

Babel is run by Francis Ronge. Contact: francisronge@icloud.com.
