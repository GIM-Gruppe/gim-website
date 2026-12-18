# Gemeinsame UI-Komponenten

## Button

`UiButton` nutzt die zentralen Farben aus `assets/css/main.css`. Keine lokalen Kopien von Button-Klassen erstellen. `href` erzeugt einen Navigationslink; ohne `href` wird ein normaler `button` gerendert. `disabled` verhindert die Aktion auch bei angegebenem `href`.

```vue
<UiButton href="/contact" label="Termin vereinbaren" />
<UiButton href="/services" label="Zu den Leistungen" style="outline" />
<UiButton label="Aktion" @click="handleAction" />
```

Props: `label`, `href`, `size` (sm/md/lg/xl, Standard lg), `style` (primary/secondary/outline), `block`, `icon`, `disabled`. Alle Größen und Varianten stehen einmalig in `Button.vue`. Zusätzliche Attribute und Ereignisse werden an das tatsächliche Element weitergereicht.

## ThemeToggle

Hell/Dunkel umschalten; Details zur Systempräferenz und den Farben siehe Haupt-README. Die CSS-Variablen sind die einzige Farbquelle für beide Modi. Keine zusätzlichen Theme-Pakete nötig.
