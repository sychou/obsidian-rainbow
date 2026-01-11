import { Plugin } from 'obsidian';

interface RainbowCSVSettings {
	enabled: boolean;
}

const DEFAULT_SETTINGS: RainbowCSVSettings = {
	enabled: true
};

export default class RainbowCSVPlugin extends Plugin {
	settings!: RainbowCSVSettings;

	async onload() {
		await this.loadSettings();

		this.registerMarkdownCodeBlockProcessor('csv', (source, el) => {
			if (!this.settings.enabled) {
				el.textContent = source;
				return;
			}
			
			el.innerHTML = this.colorizeCSV(source);
		});

		this.addCommand({
			id: 'toggle-rainbow-csv',
			name: 'Toggle Rainbow CSV',
			callback: () => {
				this.settings.enabled = !this.settings.enabled;
				this.saveSettings();
			}
		});
	}

	private colorizeCSV(source: string): string {
		const MAX_ROWS = 1000;
		const lines = source.split('\n').filter(line => line.trim());

		if (lines.length === 0) return '';

		// Detect delimiter from first line
		const delimiter = this.detectDelimiter(lines[0]);

		const output: string[] = ['<div class="csv-container">'];

		// Warn about large files
		const rowCount = Math.min(lines.length, MAX_ROWS);
		if (lines.length > MAX_ROWS) {
			output.push(`<div class="csv-warning">⚠️ Large file: showing first ${MAX_ROWS} rows of ${lines.length}</div>`);
		}

		// Process rows efficiently
		for (let r = 0; r < rowCount; r++) {
			const cells = lines[r].split(delimiter);
			output.push('<div class="csv-row">');

			for (let c = 0; c < cells.length; c++) {
				const cell = this.escapeHtml(cells[c]);
				output.push(`<span class="csv-col-${c % 15}">${cell}</span>`);
				if (c < cells.length - 1) {
					output.push(`<span class="csv-delimiter">${delimiter === '\t' ? '    ' : delimiter}</span>`);
				}
			}

			output.push('</div>');
		}

		output.push('</div>');
		return output.join('');
	}

	private detectDelimiter(firstLine: string): string {
		const delimiters = [',', '\t', ';', '|'];
		let maxCount = 0;
		let bestDelimiter = ',';

		for (const delim of delimiters) {
			const count = firstLine.split(delim).length - 1;
			if (count > maxCount) {
				maxCount = count;
				bestDelimiter = delim;
			}
		}

		return maxCount > 0 ? bestDelimiter : ',';
	}

	private escapeHtml(text: string): string {
		return text
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;')
			.replace(/'/g, '&#039;');
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}
