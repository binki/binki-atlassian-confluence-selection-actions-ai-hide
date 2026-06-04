// ==UserScript==
// @name binki-atlassian-confluence-selection-actions-ai-hide
// @homepageURL https://github.com/binki/binki-atlassian-confluence-selection-actions-ai-hide
// @version 1.0.0
// @match https://*.atlassian.net/wiki/*
// ==/UserScript==

const style = document.createElement('style');
style.append(document.createTextNode(`div:has(> div > button[data-testid=defineButton]),
div:has(> div > button[data-testid='context-menu-rovo-chat-button']),
div:has(> div > button[data-testid=defineButton]) + div[data-toolbar-component=separator] {
  display: none;
}`));
document.head.append(style);
