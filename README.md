# Language Text Formatter

An Obsidian plugin that automatically formats text in different languages with custom HTML wrapping. Perfect for multilingual documents, academic writing, and language learning notes.

## Features

- **Multi-language Support**: Pre-configured for Arabic, Hebrew, Chinese, Japanese, Korean, and Thai
- **Custom Language Configuration**: Add your own languages with custom Unicode ranges
- **Automatic Formatting**: Auto-format text on paste or manually format selections
- **Smart Exclusions**: Skip formatting in headings and code blocks
- **Flexible HTML Wrapping**: Customize HTML tags and styling for each language
- **Command Palette Integration**: Easy access to all formatting commands

## Installation

1. Download the latest release from the [releases page](https://github.com/junaidali/obsidian-language-text-formatter/releases)
2. Extract the plugin files to your Obsidian vault's `.obsidian/plugins/language-text-formatter/` folder
3. Enable the plugin in Obsidian's Community Plugins settings

## Usage

### Commands

Access these commands via `Ctrl+P` (or `Cmd+P` on Mac):

- **Format selected text**: Apply formatting to the current selection
- **Format entire document**: Format all text in the current document
- **Wrap selection with [Language] formatting**: Wrap selection with specific language formatting

### Auto-formatting

Enable "Auto-format on paste" in settings to automatically format text when you paste it into Obsidian.

### Language Configuration

Each language can be configured with:

- **Enable/Disable**: Turn formatting on/off for specific languages
- **Unicode Ranges**: Define which Unicode characters to detect (e.g., `0600-06FF` for Arabic)
- **HTML Before/After**: Custom HTML tags to wrap the text (e.g., `<span style="font-size: 1.4em;">`)

### Default Languages

| Language | Unicode Ranges | Default Styling |
|----------|----------------|-----------------|
| Arabic | 0600-06FF, 0750-077F, 08A0-08FF, FB50-FDFF, FE70-FEFF | 1.4em font size |
| Hebrew | 0590-05FF, FB1D-FB4F | 1.3em font size |
| Chinese | 4E00-9FFF, 3400-4DBF, 20000-2A6DF | 1.2em font size |
| Japanese | 3040-309F, 30A0-30FF, 31F0-31FF, 4E00-9FFF | 1.2em font size |
| Korean | AC00-D7AF, 1100-11FF, 3130-318F | 1.2em font size |
| Thai | 0E00-0E7F | 1.3em font size |

## Settings

### Global Options

- **Exclude headings**: Don't format text in markdown headings (`# Header`)
- **Exclude code blocks**: Don't format text inside code blocks (```` ``` ````)
- **Auto-format on paste**: Automatically format pasted text

### Language-specific Settings

For each language, you can configure:

- **Enable**: Turn the language on/off
- **Unicode ranges**: Comma-separated Unicode ranges to detect
- **HTML before text**: HTML to insert before the text
- **HTML after text**: HTML to insert after the text

## Examples

### Arabic Text
```
مرحبا بالعالم
```
Becomes:
```html
<span style="font-size: 1.4em;">مرحبا بالعالم</span>
```

### Mixed Language Document
```
# My Notes

This is English text.

هذا نص عربي

これは日本語のテキストです
```

With appropriate formatting applied to the Arabic and Japanese text.

## Development

### Building from Source

1. Clone the repository
2. Install dependencies: `npm install`
3. Build the plugin: `npm run build`
4. The compiled files will be in the `dist/` folder

### File Structure

- `main.ts` - Main plugin logic
- `manifest.json` - Plugin metadata
- `styles.css` - Plugin styling
- `main.js` - Compiled JavaScript (generated)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source. Please check the license file for details.

## Support

If you encounter any issues or have feature requests, please open an issue on the [GitHub repository](https://github.com/junaidali/obsidian-language-text-formatter).

## Changelog

### Version 1.0.0
- Initial release
- Support for 6 languages (Arabic, Hebrew, Chinese, Japanese, Korean, Thai)
- Auto-formatting on paste
- Manual formatting commands
- Customizable HTML wrapping
- Smart exclusions for headings and code blocks
