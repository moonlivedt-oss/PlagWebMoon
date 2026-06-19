const FONT_PRESETS = {
    sans:      { heading: 'Inter',              body: 'Inter',          label: 'Modern Sans (Inter)',                  import: 'Inter:wght@400;500;600;700;800' },
    display:   { heading: 'Poppins',             body: 'Inter',          label: 'Display (Poppins + Inter)',            import: 'Poppins:wght@500;600;700;800&family=Inter:wght@400;500' },
    serif:     { heading: 'Playfair Display',    body: 'Lora',           label: 'Elegant Serif (Playfair + Lora)',      import: 'Playfair+Display:wght@500;600;700;800&family=Lora:wght@400;500;600' },
    bold:      { heading: 'Space Grotesk',       body: 'Space Grotesk',  label: 'Bold Display (Space Grotesk)',         import: 'Space+Grotesk:wght@400;500;600;700' },
    mono:      { heading: 'JetBrains Mono',      body: 'JetBrains Mono', label: 'Mono Tech (JetBrains Mono)',           import: 'JetBrains+Mono:wght@400;500;600;700' },
    elegant:   { heading: 'Cormorant Garamond',  body: 'Source Sans 3',  label: 'Refined (Cormorant + Source Sans)',    import: 'Cormorant+Garamond:wght@500;600;700&family=Source+Sans+3:wght@400;500;600' },
    classic:   { heading: 'Merriweather',        body: 'Nunito Sans',    label: 'Classic (Merriweather + Nunito Sans)', import: 'Merriweather:wght@400;700;900&family=Nunito+Sans:wght@400;600;700' },
    geometric: { heading: 'Montserrat',          body: 'Karla',          label: 'Geometric (Montserrat + Karla)',       import: 'Montserrat:wght@500;600;700;800&family=Karla:wght@400;500;600' },
    rounded:   { heading: 'Quicksand',           body: 'Mukta',          label: 'Friendly Rounded (Quicksand + Mukta)', import: 'Quicksand:wght@500;600;700&family=Mukta:wght@400;500;600' },
    luxury:    { heading: 'Bodoni Moda',         body: 'Manrope',        label: 'Luxury (Bodoni Moda + Manrope)',       import: 'Bodoni+Moda:wght@500;600;700;800&family=Manrope:wght@400;500;600' },
    brutalist: { heading: 'Archivo Black',       body: 'Archivo',        label: 'Brutalist (Archivo Black + Archivo)',  import: 'Archivo+Black&family=Archivo:wght@400;500;600;700' },
    handwritten: { heading: 'Caveat',            body: 'Nunito',         label: 'Handwritten (Caveat + Nunito)',        import: 'Caveat:wght@500;600;700&family=Nunito:wght@400;500;600;700' }
};

module.exports = FONT_PRESETS;
