# How to replace a font across every comp in After Effects

Change one font everywhere in an After Effects project with a short script, plus how to find the exact font names. Undo can't reverse it, so save a copy first.

To replace a font across every comp in After Effects, run the short script below. It needs After Effects 24.5 or newer. **Save a copy of your project first, because Undo can't reverse the swap.** We found no menu command that does this. **File > Dependencies > Find Missing Fonts** only finds fonts that are missing.

We make Cutline, a plugin for Premiere Pro and After Effects, but you don't need it for this. We tested the font swap on 22 December 2026 in After Effects (Beta) 27.2 on a Mac, in a throwaway project. We haven't tried it in 24.5 itself. That's the version the [After Effects scripting guide](https://ae-scripting.docsforadobe.dev/general/project/) gives for the commands it uses.

## 1. Save a copy of the project

Do this before you run anything. The scripting guide says the swap can't be undone, and our test agreed: Undo took back the edit made before the swap and left the new font in place.

## 2. Get the exact font names

The script needs each font's PostScript name, which can differ from the name you see in menus. Arial Regular, for example, is `ArialMT`.

This script lists the names of the fonts your project uses. Save it as a plain text file ending in `.jsx`, such as `list-fonts.jsx`, then run it with **File > Scripts > Run Script File**.

```
var u = app.project.usedFonts, names = [];
for (var i = 0; i < u.length; i++) names.push(u[i].font.postScriptName);
alert(names.join("\n"));
```

Write down the name of the font you want to get rid of. You need the new font's PostScript name too. If the project already uses that font, it's in the same list. If it doesn't, add a text layer set in the new font, run the list script again and copy its name. Delete that layer after the swap.

## 3. Run the swap

Save this as a second plain text file, such as `replace-font.jsx`. Change the two names at the top, keeping the quote marks.

```
// Change one font everywhere in the open project.
(function () {
    var from = "ArialMT"; // the font you want to get rid of
    var to = "Georgia";   // the font to use instead
    var a = app.fonts.getFontsByPostScriptName(from);
    var b = app.fonts.getFontsByPostScriptName(to);
    if (!a || !a.length || !b || !b.length) {
        alert("Can't find one of those fonts. Check the names.");
        return;
    }
    app.project.replaceFont(a[0], b[0]);
})();
```

With the project open, run it from **File > Scripts > Run Script File**. If you see "Can't find one of those fonts", check both names.

**It worked if** you run the list script again and the old name has gone.

## 4. Run it again for each weight

Each weight has its own name, so swapping the regular doesn't touch the bold. Change the two names and run the script once per weight.

## What it changes

In our test, the swap changed:

- text in two different comps
- text on a locked layer
- text on a hidden layer
- every keyframe of an animated Source Text

In a layer with mixed fonts, only the characters in the named font changed. A word set in `Georgia-Bold` stayed as it was.

## What we didn't test

Check these yourself if your project uses them:

- variable fonts
- text made by expressions
- Essential Graphics templates
- fonts that are missing from your Mac

The scripting guide also says that if the new font lacks a letter, After Effects picks a fallback font for it. We didn't test that, so look over any accents and symbols.

We also make [Cutline](/index.html), an AI plugin for Premiere Pro and After Effects on a Mac that you control from Claude.
