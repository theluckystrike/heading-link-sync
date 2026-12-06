import { afterEach, describe, expect, it } from 'vitest';
import { Setting } from 'obsidian';
import { App } from 'obsidian-test-mocks/obsidian';
import {
	PRO_BRAT_CTA_TEXT,
	PRO_MONTHLY_CHECKOUT_URL,
	PRO_SPONSOR_CHECKOUT_URL,
	PRO_VALUE_ACTIVATE_NOTE,
	PRO_VALUE_COMPARE_TEXT,
	PRO_VALUE_CTA_ARIA_LABEL,
	PRO_VALUE_CTA_TEXT,
	PRO_VALUE_HEADLINE,
	PRO_VALUE_MONTHLY_CTA_ARIA_LABEL,
	PRO_VALUE_MONTHLY_CTA_TEXT,
} from '../src/license/github-obsidian';
import HeadingLinkSyncPlugin from '../src/main';
import { HeadingLinkSyncSettingTab } from '../src/settings';
import { bindPro } from '../src/pro';
import manifest from '../manifest.json';

afterEach(() => bindPro(null));

function fakePro(active: boolean) {
	return {
		isPro: () => active,
		hasToken: () => active,
		isChecking: () => false,
		getState: () => ({ status: active ? 'pro' : 'signed-out', lastAttemptAt: 0 }),
		onChange: () => () => undefined,
	};
}

describe('ProValueCard in heading-link-sync settings', () => {
	it('renders the $29 lifetime CTA, feature bullets, and activation note when free and hides when Pro', () => {
		const app = App.createConfigured__({ files: { 'a.md': '# Heading' } });
		const plugin = new HeadingLinkSyncPlugin(app as never, manifest as never);
		const tab = new HeadingLinkSyncSettingTab(app as never, plugin);
		const row = tab.getSettingDefinitions().find((item) => 'name' in item && item.name === 'Pro catalog value');
		expect(row).toBeDefined();
		if (!row || !('render' in row) || !row.render || !('visible' in row) || !row.visible) {
			throw new Error('Missing Pro value card row');
		}
		expect(row.visible()).toBe(true);
		const setting = new Setting(document.createElement('div'));
		row.render(setting, {} as never);
		expect(setting.settingEl.textContent).toContain(PRO_VALUE_HEADLINE);
		expect(PRO_VALUE_HEADLINE).toContain('278+');
		const primaryCta = setting.settingEl.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-cta-primary');
		expect(primaryCta?.getAttribute('href')).toBe(PRO_SPONSOR_CHECKOUT_URL);
		expect(primaryCta?.getAttribute('href')).toContain('sponsor=theluckystrike');
		expect(primaryCta?.getAttribute('href')).toContain('tier_id=690565');
		expect(primaryCta?.getAttribute('href')).toContain('frequency=one-time');
		expect(primaryCta?.getAttribute('aria-label')).toBe(PRO_VALUE_CTA_ARIA_LABEL);
		expect(primaryCta?.textContent).toBe(PRO_VALUE_CTA_TEXT);
		const secondaryCta = setting.settingEl.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-cta-secondary');
		expect(secondaryCta?.getAttribute('href')).toBe(PRO_MONTHLY_CHECKOUT_URL);
		expect(secondaryCta?.getAttribute('href')).toContain('sponsor=theluckystrike');
		expect(secondaryCta?.getAttribute('href')).toContain('tier_id=690564');
		expect(secondaryCta?.getAttribute('href')).toContain('frequency=recurring');
		expect(secondaryCta?.getAttribute('aria-label')).toBe(PRO_VALUE_MONTHLY_CTA_ARIA_LABEL);
		expect(secondaryCta?.textContent).toBe(PRO_VALUE_MONTHLY_CTA_TEXT);
		const link = setting.settingEl.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-cta');
		expect(link?.getAttribute('href')).toBe('https://notemods.com/pro/go?p=heading-link-sync&s=settings');
		expect(link?.textContent).toBe(PRO_VALUE_COMPARE_TEXT);
		const bratLink = setting.settingEl.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-brat');
		expect(bratLink?.textContent).toBe(PRO_BRAT_CTA_TEXT);
		expect(PRO_BRAT_CTA_TEXT).toContain('141+');
		const features = setting.settingEl.querySelectorAll('ul.pf-pro-value-card-features li');
		expect(features).toHaveLength(3);
		const activate = setting.settingEl.querySelector<HTMLParagraphElement>('p.pf-pro-value-card-activate');
		expect(activate?.textContent).toBe(PRO_VALUE_ACTIVATE_NOTE);

		plugin.pro = fakePro(true) as never;
		expect(row.visible()).toBe(false);
	});
});
