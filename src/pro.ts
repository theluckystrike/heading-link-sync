// Pro through GitHub Sponsors (packages/license, github.ts). product.yaml pro: holds the same values; fx check compares them.
// The one facade for Pro checks: code outside this file and main.ts calls isPro() and onProChange() only.
import { Notice } from 'obsidian';
import type { SponsorsConfig, SponsorsManager } from './license/index';
import { CATALOG_TEXT, PRO_FAILED_CHECK_TEXT, PRO_RECHECK_TEXT, proNoticeKind } from './license/github-obsidian';

export const SPONSORS: SponsorsConfig = {
	// Public client id of the seller's OAuth App (device flow on, no client secret anywhere).
	clientId: 'Ov23lic5UPGPZqhBlBGg',
	sponsorLogin: 'theluckystrike',
	minMonthlyUsd: 5,
	oneTimeUsd: 15,
	// 0 = a one-time sponsorship turns Pro on for life.
	oneTimeMonths: 0,
	// Read-only profile access: the sponsorship tier fields need it. No repository or write access.
	scope: 'read:user',
};

export const PRO_UI = {
	proSummary: 'Pro updates Markdown links and block ID links, shows the changes before it applies them, and finds broken heading links with one-click fixes.',
	priceText: 'Sponsor $5 a month, or $15 once. When you have paid $15 in total, Pro stays on.',
};

let manager: SponsorsManager | null = null;

/** main.ts binds the GitHub Sponsors manager once in onload, and unbinds it in onunload. */
export function bindPro(m: SponsorsManager | null): void {
	manager = m;
}

/** True when Pro features are on, from the cached GitHub Sponsors answer. Never sends a request. */
export function isPro(): boolean {
	return manager?.isPro() ?? false;
}

/** Calls cb each time the Pro state changes. Returns a function that removes cb. */
export function onProChange(cb: () => void): () => void {
	return manager ? manager.onChange(cb) : () => undefined;
}

/** Measured upgrade link routed through notemods.com/pro/go for a given in-plugin surface. */
export function proGoUrl(surface: string): string {
	const s = surface.toLowerCase().replace(/[^a-z0-9_-]/g, '-').slice(0, 32) || 'notice';
	return `https://notemods.com/pro/go?p=heading-link-sync&s=${s}`;
}

/** Shows a contextual Pro upgrade notice routed via /pro/go?p=heading-link-sync&s=<surface>. Never pitches a Pro user. */
export function showUpgradeNotice(lead: string, surface: string): Notice | null {
	const kind = manager ? proNoticeKind(manager) : 'pitch';
	if (kind === 'none') return null;
	if (kind === 'recheck') return new Notice(`${lead} ${PRO_RECHECK_TEXT}`);
	const failed = !!manager && manager.hasToken() && manager.getState().status === 'unchecked';
	const body = `${lead} Fix broken heading links with one-click preview and apply, plus Markdown and block ID sync. ${CATALOG_TEXT}${failed ? ` ${PRO_FAILED_CHECK_TEXT}` : ''}`;
	const url = proGoUrl(surface);
	const fragment = createFragment((f) => {
		f.createSpan({ text: body });
		const btn = f.createDiv().createEl('button', { text: 'Get Pro', cls: 'mod-cta hls-pro-cta', attr: { 'data-pro-url': url } });
		btn.addEventListener('click', () => window.open(url, '_blank', 'noopener'));
	});
	return new Notice(fragment, 10000);
}
