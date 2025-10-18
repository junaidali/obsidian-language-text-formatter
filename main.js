System.register("main", ["obsidian"], function (exports_1, context_1) {
    "use strict";
    var obsidian_1, DEFAULT_SETTINGS, LanguageFormatterPlugin, LanguageFormatterSettingTab;
    var __moduleName = context_1 && context_1.id;
    return {
        setters: [
            function (obsidian_1_1) {
                obsidian_1 = obsidian_1_1;
            }
        ],
        execute: function () {
            DEFAULT_SETTINGS = {
                languages: {
                    arabic: {
                        enabled: true,
                        name: 'Arabic',
                        unicodeRanges: '0600-06FF,0750-077F,08A0-08FF,FB50-FDFF,FE70-FEFF',
                        htmlBefore: '<span style="font-size: 1.4em;">',
                        htmlAfter: '</span>'
                    },
                    hebrew: {
                        enabled: false,
                        name: 'Hebrew',
                        unicodeRanges: '0590-05FF,FB1D-FB4F',
                        htmlBefore: '<span style="font-size: 1.3em;">',
                        htmlAfter: '</span>'
                    },
                    chinese: {
                        enabled: false,
                        name: 'Chinese',
                        unicodeRanges: '4E00-9FFF,3400-4DBF,20000-2A6DF',
                        htmlBefore: '<span style="font-size: 1.2em;">',
                        htmlAfter: '</span>'
                    },
                    japanese: {
                        enabled: false,
                        name: 'Japanese',
                        unicodeRanges: '3040-309F,30A0-30FF,31F0-31FF,4E00-9FFF',
                        htmlBefore: '<span style="font-size: 1.2em;">',
                        htmlAfter: '</span>'
                    },
                    korean: {
                        enabled: false,
                        name: 'Korean',
                        unicodeRanges: 'AC00-D7AF,1100-11FF,3130-318F',
                        htmlBefore: '<span style="font-size: 1.2em;">',
                        htmlAfter: '</span>'
                    },
                    thai: {
                        enabled: false,
                        name: 'Thai',
                        unicodeRanges: '0E00-0E7F',
                        htmlBefore: '<span style="font-size: 1.3em;">',
                        htmlAfter: '</span>'
                    }
                },
                excludeHeadings: true,
                excludeCodeBlocks: true,
                autoFormat: true
            };
            LanguageFormatterPlugin = class LanguageFormatterPlugin extends obsidian_1.Plugin {
                async onload() {
                    await this.loadSettings();
                    // Add command to manually format selection
                    this.addCommand({
                        id: 'format-selected-text',
                        name: 'Format selected text',
                        editorCallback: (editor) => {
                            this.formatSelection(editor);
                        }
                    });
                    // Add command to format entire document
                    this.addCommand({
                        id: 'format-entire-document',
                        name: 'Format entire document',
                        editorCallback: (editor) => {
                            this.formatEntireDocument(editor);
                        }
                    });
                    // Add commands for each language to wrap selection
                    Object.entries(this.settings.languages).forEach(([key, lang]) => {
                        this.addCommand({
                            id: `wrap-${key}`,
                            name: `Wrap selection with ${lang.name} formatting`,
                            editorCallback: (editor) => {
                                this.wrapSelection(editor, lang);
                            }
                        });
                    });
                    // Auto-format on paste if enabled
                    this.registerEvent(this.app.workspace.on('editor-paste', (evt, editor) => {
                        if (this.settings.autoFormat) {
                            setTimeout(() => {
                                const cursor = editor.getCursor();
                                const line = editor.getLine(cursor.line);
                                const formatted = this.formatLine(line);
                                if (formatted !== line) {
                                    editor.setLine(cursor.line, formatted);
                                }
                            }, 10);
                        }
                    }));
                    this.addSettingTab(new LanguageFormatterSettingTab(this.app, this));
                }
                buildRegexForLanguage(lang) {
                    const ranges = lang.unicodeRanges.split(',').map(range => {
                        if (range.includes('-')) {
                            return `\\u{${range.replace('-', '}-\\u{')}}`;
                        }
                        return `\\u{${range}}`;
                    }).join('');
                    // Match sequences of the target language characters (including spaces between them)
                    return new RegExp(`[${ranges}][${ranges}\\s]*[${ranges}]|[${ranges}]`, 'gu');
                }
                formatLine(line) {
                    // Skip if already formatted or is a heading
                    if (this.settings.excludeHeadings && line.match(/^#{1,6}\s/)) {
                        return line;
                    }
                    // Skip if in code block markers
                    if (line.trim().startsWith('```')) {
                        return line;
                    }
                    let formatted = line;
                    // Process each enabled language
                    Object.values(this.settings.languages).forEach(lang => {
                        if (!lang.enabled)
                            return;
                        const regex = this.buildRegexForLanguage(lang);
                        // Skip text that's already wrapped
                        const wrappedPattern = new RegExp(this.escapeRegex(lang.htmlBefore) + '.*?' + this.escapeRegex(lang.htmlAfter), 'g');
                        formatted = formatted.replace(regex, (match) => {
                            // Don't wrap if already wrapped
                            const beforeMatch = formatted.substring(Math.max(0, formatted.indexOf(match) - lang.htmlBefore.length), formatted.indexOf(match));
                            if (beforeMatch === lang.htmlBefore) {
                                return match;
                            }
                            return `${lang.htmlBefore}${match}${lang.htmlAfter}`;
                        });
                    });
                    return formatted;
                }
                escapeRegex(str) {
                    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                }
                formatSelection(editor) {
                    const selection = editor.getSelection();
                    if (!selection)
                        return;
                    const formatted = this.formatLine(selection);
                    editor.replaceSelection(formatted);
                }
                wrapSelection(editor, lang) {
                    const selection = editor.getSelection();
                    if (!selection)
                        return;
                    editor.replaceSelection(`${lang.htmlBefore}${selection}${lang.htmlAfter}`);
                }
                formatEntireDocument(editor) {
                    const content = editor.getValue();
                    const lines = content.split('\n');
                    let inCodeBlock = false;
                    const formatted = lines.map(line => {
                        // Track code blocks
                        if (line.trim().startsWith('```')) {
                            inCodeBlock = !inCodeBlock;
                            return line;
                        }
                        if (this.settings.excludeCodeBlocks && inCodeBlock) {
                            return line;
                        }
                        return this.formatLine(line);
                    }).join('\n');
                    editor.setValue(formatted);
                }
                async loadSettings() {
                    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
                }
                async saveSettings() {
                    await this.saveData(this.settings);
                }
            };
            exports_1("default", LanguageFormatterPlugin);
            LanguageFormatterSettingTab = class LanguageFormatterSettingTab extends obsidian_1.PluginSettingTab {
                constructor(app, plugin) {
                    super(app, plugin);
                    this.plugin = plugin;
                }
                display() {
                    const { containerEl } = this;
                    containerEl.empty();
                    containerEl.createEl('h2', { text: 'Language Text Formatter Settings' });
                    new obsidian_1.Setting(containerEl)
                        .setName('Exclude headings')
                        .setDesc('Don\'t format text in markdown headings (# Header)')
                        .addToggle(toggle => toggle
                        .setValue(this.plugin.settings.excludeHeadings)
                        .onChange(async (value) => {
                        this.plugin.settings.excludeHeadings = value;
                        await this.plugin.saveSettings();
                    }));
                    new obsidian_1.Setting(containerEl)
                        .setName('Exclude code blocks')
                        .setDesc('Don\'t format text inside code blocks (```)')
                        .addToggle(toggle => toggle
                        .setValue(this.plugin.settings.excludeCodeBlocks)
                        .onChange(async (value) => {
                        this.plugin.settings.excludeCodeBlocks = value;
                        await this.plugin.saveSettings();
                    }));
                    new obsidian_1.Setting(containerEl)
                        .setName('Auto-format on paste')
                        .setDesc('Automatically format pasted text')
                        .addToggle(toggle => toggle
                        .setValue(this.plugin.settings.autoFormat)
                        .onChange(async (value) => {
                        this.plugin.settings.autoFormat = value;
                        await this.plugin.saveSettings();
                    }));
                    containerEl.createEl('h3', { text: 'Language Configurations' });
                    Object.entries(this.plugin.settings.languages).forEach(([key, lang]) => {
                        const settingDiv = containerEl.createDiv({ cls: 'language-config-section' });
                        settingDiv.createEl('h4', { text: lang.name });
                        new obsidian_1.Setting(settingDiv)
                            .setName('Enable')
                            .setDesc(`Enable formatting for ${lang.name}`)
                            .addToggle(toggle => toggle
                            .setValue(lang.enabled)
                            .onChange(async (value) => {
                            this.plugin.settings.languages[key].enabled = value;
                            await this.plugin.saveSettings();
                        }));
                        new obsidian_1.Setting(settingDiv)
                            .setName('Unicode ranges')
                            .setDesc('Comma-separated Unicode ranges (e.g., 0600-06FF,0750-077F)')
                            .addText(text => text
                            .setPlaceholder('0600-06FF')
                            .setValue(lang.unicodeRanges)
                            .onChange(async (value) => {
                            this.plugin.settings.languages[key].unicodeRanges = value;
                            await this.plugin.saveSettings();
                        }));
                        new obsidian_1.Setting(settingDiv)
                            .setName('HTML before text')
                            .setDesc('HTML to insert before the text')
                            .addTextArea(text => text
                            .setPlaceholder('<span style="font-size: 1.4em;">')
                            .setValue(lang.htmlBefore)
                            .onChange(async (value) => {
                            this.plugin.settings.languages[key].htmlBefore = value;
                            await this.plugin.saveSettings();
                        }));
                        new obsidian_1.Setting(settingDiv)
                            .setName('HTML after text')
                            .setDesc('HTML to insert after the text')
                            .addText(text => text
                            .setPlaceholder('</span>')
                            .setValue(lang.htmlAfter)
                            .onChange(async (value) => {
                            this.plugin.settings.languages[key].htmlAfter = value;
                            await this.plugin.saveSettings();
                        }));
                        settingDiv.createEl('hr');
                    });
                    containerEl.createEl('p', {
                        text: 'Use Ctrl+P (Cmd+P on Mac) to access commands for formatting text.',
                        cls: 'setting-item-description'
                    });
                }
            };
        }
    };
});
