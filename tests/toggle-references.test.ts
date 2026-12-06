import { describe, expect, it, vi } from 'vitest';
import { App } from 'obsidian-test-mocks/obsidian';
import HeadingLinkSyncPlugin from '../src/main';
import manifest from '../manifest.json';

describe('HeadingLinkSyncPlugin.toggleReferenceCounts', () => {
	it('flips referenceCounts, persists settings, and returns the updated state', async () => {
		const app = App.createConfigured__({ files: {} });
		const plugin = new HeadingLinkSyncPlugin(app as never, manifest as never);
		await plugin.loadSettings();
		const saveSpy = vi.spyOn(plugin, 'saveData');

		expect(plugin.settings.referenceCounts).toBe(true);

		const off = await plugin.toggleReferenceCounts();
		expect(off).toBe(false);
		expect(plugin.settings.referenceCounts).toBe(false);
		expect(saveSpy).toHaveBeenCalledTimes(1);

		const on = await plugin.toggleReferenceCounts();
		expect(on).toBe(true);
		expect(plugin.settings.referenceCounts).toBe(true);
		expect(saveSpy).toHaveBeenCalledTimes(2);
	});

	it('preserves all other settings when toggling reference counts', async () => {
		const app = App.createConfigured__({ files: {} });
		const plugin = new HeadingLinkSyncPlugin(app as never, manifest as never);
		await plugin.loadSettings();
		plugin.settings.mode = 'ask';
		plugin.settings.delayMs = 2500;
		plugin.settings.excludedFolders = 'Templates\nArchive';

		await plugin.toggleReferenceCounts();

		expect(plugin.settings.referenceCounts).toBe(false);
		expect(plugin.settings.mode).toBe('ask');
		expect(plugin.settings.delayMs).toBe(2500);
		expect(plugin.settings.excludedFolders).toBe('Templates\nArchive');
	});

	it('refreshes reference badges via saveSettings on each toggle', async () => {
		const app = App.createConfigured__({ files: {} });
		const plugin = new HeadingLinkSyncPlugin(app as never, manifest as never);
		await plugin.loadSettings();
		const saveSettingsSpy = vi.spyOn(plugin, 'saveSettings');

		await plugin.toggleReferenceCounts();
		expect(saveSettingsSpy).toHaveBeenCalledTimes(1);
	});
});
