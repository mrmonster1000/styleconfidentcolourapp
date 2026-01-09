/**
 * Complete 12-Season Colour Analysis Palettes
 * Each palette contains colours organised by category
 * Curated for Style Confident by Kelly Harvey-Welsh
 */

export const seasons = {
  // ============ SPRING ============
  lightSpring: {
    id: 'light-spring',
    name: 'Light Spring',
    characteristics: 'Warm undertone, light and bright. Delicate, fresh, and luminous.',
    celebs: 'Taylor Swift, Scarlett Johansson, Amy Adams',
    bestFor: 'Light, warm, clear colours with yellow undertones',
    avoid: 'Dark, heavy colours and anything too muted',
    colors: {
      neutrals: [
        { hex: '#F5F0E6', name: 'Ivory' },
        { hex: '#E8DFD0', name: 'Cream' },
        { hex: '#D4C4A8', name: 'Champagne' },
        { hex: '#C9B896', name: 'Light Camel' },
        { hex: '#B5A489', name: 'Warm Taupe' },
        { hex: '#8B7355', name: 'Light Brown' },
        { hex: '#6B5B4F', name: 'Cocoa' },
        { hex: '#4A4139', name: 'Warm Charcoal' },
      ],
      coreColors: [
        { hex: '#FFB6A3', name: 'Peach' },
        { hex: '#FF9B7A', name: 'Coral' },
        { hex: '#FFCBA4', name: 'Apricot' },
        { hex: '#FFE4B5', name: 'Moccasin' },
        { hex: '#F0E68C', name: 'Light Yellow' },
        { hex: '#98D8AA', name: 'Spring Green' },
        { hex: '#7EC8E3', name: 'Light Aqua' },
        { hex: '#B8D4E8', name: 'Powder Blue' },
        { hex: '#E6A8D7', name: 'Light Orchid' },
        { hex: '#DDA0DD', name: 'Plum' },
      ],
      accents: [
        { hex: '#FF6B6B', name: 'Coral Red' },
        { hex: '#4ECDC4', name: 'Turquoise' },
        { hex: '#FFE66D', name: 'Sunny Yellow' },
        { hex: '#95E1D3', name: 'Mint' },
        { hex: '#F38181', name: 'Salmon' },
        { hex: '#AA96DA', name: 'Lavender' },
      ],
      metals: [
        { hex: '#FFD700', name: 'Light Gold' },
        { hex: '#F5DEB3', name: 'Champagne Gold' },
        { hex: '#E6BE8A', name: 'Warm Gold' },
      ],
    }
  },

  trueSpring: {
    id: 'true-spring',
    name: 'True Spring',
    characteristics: 'Warm and bright. Clear, vibrant, and sunny.',
    celebs: 'Nicole Kidman, Jessica Chastain, Emma Stone',
    bestFor: 'Warm, clear, medium-bright colours',
    avoid: 'Cool, muted or dusty colours',
    colors: {
      neutrals: [
        { hex: '#FFFAF0', name: 'Floral White' },
        { hex: '#F5DEB3', name: 'Wheat' },
        { hex: '#DEB887', name: 'Burlywood' },
        { hex: '#C4A35A', name: 'Camel' },
        { hex: '#A67B5B', name: 'Light Brown' },
        { hex: '#8B4513', name: 'Saddle Brown' },
        { hex: '#654321', name: 'Dark Brown' },
        { hex: '#3C2415', name: 'Espresso' },
      ],
      coreColors: [
        { hex: '#FF7F50', name: 'Coral' },
        { hex: '#FFA07A', name: 'Light Salmon' },
        { hex: '#FF8C00', name: 'Dark Orange' },
        { hex: '#FFD700', name: 'Gold' },
        { hex: '#9ACD32', name: 'Yellow Green' },
        { hex: '#32CD32', name: 'Lime Green' },
        { hex: '#40E0D0', name: 'Turquoise' },
        { hex: '#00CED1', name: 'Dark Turquoise' },
        { hex: '#FF69B4', name: 'Hot Pink' },
        { hex: '#FF6347', name: 'Tomato' },
      ],
      accents: [
        { hex: '#FF4500', name: 'Orange Red' },
        { hex: '#00FA9A', name: 'Spring Green' },
        { hex: '#FFFF00', name: 'Yellow' },
        { hex: '#7CFC00', name: 'Lawn Green' },
        { hex: '#FF1493', name: 'Deep Pink' },
        { hex: '#00BFFF', name: 'Deep Sky Blue' },
      ],
      metals: [
        { hex: '#FFD700', name: 'Gold' },
        { hex: '#DAA520', name: 'Goldenrod' },
        { hex: '#B8860B', name: 'Dark Goldenrod' },
      ],
    }
  },

  brightSpring: {
    id: 'bright-spring',
    name: 'Bright Spring',
    characteristics: 'Warm undertone with high contrast. Vivid and striking.',
    celebs: 'Mila Kunis, Lea Michele, Zendaya',
    bestFor: 'Clear, saturated, warm-based brights',
    avoid: 'Muted, dusty, or overly dark colours',
    colors: {
      neutrals: [
        { hex: '#FFFFF0', name: 'Ivory' },
        { hex: '#FAEBD7', name: 'Antique White' },
        { hex: '#D2B48C', name: 'Tan' },
        { hex: '#BC8F8F', name: 'Rosy Brown' },
        { hex: '#808080', name: 'Grey' },
        { hex: '#696969', name: 'Dim Grey' },
        { hex: '#404040', name: 'Charcoal' },
        { hex: '#1C1C1C', name: 'Almost Black' },
      ],
      coreColors: [
        { hex: '#FF6B35', name: 'Bright Orange' },
        { hex: '#F7931E', name: 'Tangerine' },
        { hex: '#FFD23F', name: 'Bright Yellow' },
        { hex: '#3DDC97', name: 'Bright Green' },
        { hex: '#00D1FF', name: 'Cyan' },
        { hex: '#7B68EE', name: 'Medium Slate Blue' },
        { hex: '#FF1744', name: 'Bright Red' },
        { hex: '#FF4081', name: 'Pink' },
        { hex: '#00E676', name: 'Bright Mint' },
        { hex: '#00B8D4', name: 'Bright Teal' },
      ],
      accents: [
        { hex: '#FF0000', name: 'Pure Red' },
        { hex: '#00FF00', name: 'Lime' },
        { hex: '#FF00FF', name: 'Magenta' },
        { hex: '#FFFF00', name: 'Yellow' },
        { hex: '#00FFFF', name: 'Aqua' },
        { hex: '#FF6600', name: 'Bright Orange' },
      ],
      metals: [
        { hex: '#FFD700', name: 'Bright Gold' },
        { hex: '#FFC125', name: 'Warm Gold' },
        { hex: '#CD853F', name: 'Bronze' },
      ],
    }
  },

  // ============ SUMMER ============
  lightSummer: {
    id: 'light-summer',
    name: 'Light Summer',
    characteristics: 'Cool undertone, light and soft. Delicate and ethereal.',
    celebs: 'Cate Blanchett, Naomi Watts, Elle Fanning',
    bestFor: 'Light, cool, soft colours with grey undertones',
    avoid: 'Warm, dark, or overly bright colours',
    colors: {
      neutrals: [
        { hex: '#F8F8FF', name: 'Ghost White' },
        { hex: '#E8E4E1', name: 'Soft Grey' },
        { hex: '#D3CFC8', name: 'Greige' },
        { hex: '#C4BFBA', name: 'Warm Grey' },
        { hex: '#A9A9A9', name: 'Silver Grey' },
        { hex: '#8B8589', name: 'Taupe Grey' },
        { hex: '#696969', name: 'Medium Grey' },
        { hex: '#4A4A4A', name: 'Charcoal' },
      ],
      coreColors: [
        { hex: '#E6E6FA', name: 'Lavender' },
        { hex: '#DDA0DD', name: 'Plum' },
        { hex: '#D8BFD8', name: 'Thistle' },
        { hex: '#B0C4DE', name: 'Light Steel Blue' },
        { hex: '#ADD8E6', name: 'Light Blue' },
        { hex: '#87CEEB', name: 'Sky Blue' },
        { hex: '#98FB98', name: 'Pale Green' },
        { hex: '#F0FFF0', name: 'Honeydew' },
        { hex: '#FFB6C1', name: 'Light Pink' },
        { hex: '#FFC0CB', name: 'Pink' },
      ],
      accents: [
        { hex: '#9370DB', name: 'Medium Purple' },
        { hex: '#6495ED', name: 'Cornflower' },
        { hex: '#20B2AA', name: 'Light Sea Green' },
        { hex: '#DB7093', name: 'Pale Violet Red' },
        { hex: '#BC8F8F', name: 'Rosy Brown' },
        { hex: '#778899', name: 'Light Slate Grey' },
      ],
      metals: [
        { hex: '#C0C0C0', name: 'Silver' },
        { hex: '#E8E8E8', name: 'Platinum' },
        { hex: '#B9D3EE', name: 'Soft Silver' },
      ],
    }
  },

  trueSummer: {
    id: 'true-summer',
    name: 'True Summer',
    characteristics: 'Cool and muted. Soft, elegant, and sophisticated.',
    celebs: 'Jennifer Aniston, Sarah Jessica Parker, Olivia Palermo',
    bestFor: 'Cool, muted, medium colours',
    avoid: 'Warm, bright, or stark colours',
    colors: {
      neutrals: [
        { hex: '#F5F5F5', name: 'White Smoke' },
        { hex: '#DCDCDC', name: 'Gainsboro' },
        { hex: '#C0C0C0', name: 'Silver' },
        { hex: '#A9A9A9', name: 'Dark Grey' },
        { hex: '#808080', name: 'Grey' },
        { hex: '#696969', name: 'Dim Grey' },
        { hex: '#505050', name: 'Charcoal' },
        { hex: '#363636', name: 'Jet' },
      ],
      coreColors: [
        { hex: '#B0C4DE', name: 'Light Steel Blue' },
        { hex: '#6B8E9F', name: 'Dusty Blue' },
        { hex: '#708090', name: 'Slate Grey' },
        { hex: '#8FBC8F', name: 'Dark Sea Green' },
        { hex: '#5F9EA0', name: 'Cadet Blue' },
        { hex: '#4682B4', name: 'Steel Blue' },
        { hex: '#BC8F8F', name: 'Rosy Brown' },
        { hex: '#C08081', name: 'Dusty Rose' },
        { hex: '#9370DB', name: 'Medium Purple' },
        { hex: '#8B668B', name: 'Plum' },
      ],
      accents: [
        { hex: '#6A5ACD', name: 'Slate Blue' },
        { hex: '#7B68EE', name: 'Medium Slate Blue' },
        { hex: '#DB7093', name: 'Pale Violet Red' },
        { hex: '#CD5C5C', name: 'Indian Red' },
        { hex: '#3CB371', name: 'Medium Sea Green' },
        { hex: '#48D1CC', name: 'Medium Turquoise' },
      ],
      metals: [
        { hex: '#C0C0C0', name: 'Silver' },
        { hex: '#A9A9A9', name: 'Pewter' },
        { hex: '#E6E8FA', name: 'Cool Platinum' },
      ],
    }
  },

  softSummer: {
    id: 'soft-summer',
    name: 'Soft Summer',
    characteristics: 'Cool-neutral undertone. Muted, gentle, and understated.',
    celebs: 'Jessica Biel, Emily Blunt, Dakota Johnson',
    bestFor: 'Muted, soft, cool-neutral colours',
    avoid: 'Bright, warm, or high-contrast colours',
    colors: {
      neutrals: [
        { hex: '#FAF0E6', name: 'Linen' },
        { hex: '#E0D8D0', name: 'Soft Taupe' },
        { hex: '#C8BDB1', name: 'Mushroom' },
        { hex: '#B0A090', name: 'Warm Taupe' },
        { hex: '#989088', name: 'Stone' },
        { hex: '#787068', name: 'Driftwood' },
        { hex: '#585048', name: 'Dark Taupe' },
        { hex: '#403830', name: 'Espresso' },
      ],
      coreColors: [
        { hex: '#D4C4BC', name: 'Soft Mauve' },
        { hex: '#C9B8B0', name: 'Dusty Rose' },
        { hex: '#B5A9A0', name: 'Cocoa' },
        { hex: '#9CB4AC', name: 'Sage' },
        { hex: '#8AA4A0', name: 'Dusty Teal' },
        { hex: '#7C9498', name: 'Stormy Sea' },
        { hex: '#A0A8B0', name: 'Cool Grey' },
        { hex: '#909CA8', name: 'Slate' },
        { hex: '#B8A8B8', name: 'Soft Lavender' },
        { hex: '#A898A0', name: 'Mauve' },
      ],
      accents: [
        { hex: '#8B7B8B', name: 'Soft Plum' },
        { hex: '#7B8B8B', name: 'Soft Teal' },
        { hex: '#98A898', name: 'Soft Green' },
        { hex: '#A89898', name: 'Dusty Pink' },
        { hex: '#889898', name: 'Soft Blue' },
        { hex: '#988898', name: 'Soft Purple' },
      ],
      metals: [
        { hex: '#C0C0C0', name: 'Soft Silver' },
        { hex: '#B8B8B8', name: 'Pewter' },
        { hex: '#C8C0B8', name: 'Antique Silver' },
      ],
    }
  },

  // ============ AUTUMN ============
  softAutumn: {
    id: 'soft-autumn',
    name: 'Soft Autumn',
    characteristics: 'Warm-neutral undertone. Muted, earthy, and warm.',
    celebs: 'Drew Barrymore, Gisele Bundchen, Sarah Michelle Gellar',
    bestFor: 'Muted, warm-neutral, earthy colours',
    avoid: 'Bright, cool, or high-contrast colours',
    colors: {
      neutrals: [
        { hex: '#F5F0E1', name: 'Soft Cream' },
        { hex: '#E8DCC8', name: 'Oyster' },
        { hex: '#D8C8B0', name: 'Sand' },
        { hex: '#C8B898', name: 'Camel' },
        { hex: '#B0A088', name: 'Taupe' },
        { hex: '#988870', name: 'Khaki' },
        { hex: '#706050', name: 'Coffee' },
        { hex: '#504838', name: 'Dark Earth' },
      ],
      coreColors: [
        { hex: '#C9A86C', name: 'Soft Gold' },
        { hex: '#BFA07A', name: 'Muted Mustard' },
        { hex: '#B5906A', name: 'Fawn' },
        { hex: '#A88068', name: 'Terracotta' },
        { hex: '#9B7B68', name: 'Mocha' },
        { hex: '#8D9B7B', name: 'Soft Olive' },
        { hex: '#7B8B7B', name: 'Moss' },
        { hex: '#8BA098', name: 'Soft Sage' },
        { hex: '#A8988B', name: 'Mushroom' },
        { hex: '#9B8B8B', name: 'Soft Mauve' },
      ],
      accents: [
        { hex: '#CD853F', name: 'Peru' },
        { hex: '#B87333', name: 'Copper' },
        { hex: '#8B8970', name: 'Sage Green' },
        { hex: '#A0785A', name: 'Sienna' },
        { hex: '#8B7355', name: 'Burlywood' },
        { hex: '#808060', name: 'Olive' },
      ],
      metals: [
        { hex: '#CFB53B', name: 'Antique Gold' },
        { hex: '#B8860B', name: 'Matte Gold' },
        { hex: '#8B4513', name: 'Bronze' },
      ],
    }
  },

  trueAutumn: {
    id: 'true-autumn',
    name: 'True Autumn',
    characteristics: 'Warm and muted. Rich, earthy, and natural.',
    celebs: 'Julia Roberts, Jennifer Lopez, Beyonce',
    bestFor: 'Warm, rich, earthy colours',
    avoid: 'Cool, pastel, or stark colours',
    colors: {
      neutrals: [
        { hex: '#FAF0DC', name: 'Cream' },
        { hex: '#E8D4B8', name: 'Buff' },
        { hex: '#D2B48C', name: 'Tan' },
        { hex: '#C4A76C', name: 'Camel' },
        { hex: '#A67B5B', name: 'Light Brown' },
        { hex: '#8B5A2B', name: 'Saddle' },
        { hex: '#6B4423', name: 'Brown' },
        { hex: '#3D2314', name: 'Dark Chocolate' },
      ],
      coreColors: [
        { hex: '#CD853F', name: 'Peru' },
        { hex: '#D2691E', name: 'Chocolate' },
        { hex: '#CC7722', name: 'Ochre' },
        { hex: '#B87333', name: 'Copper' },
        { hex: '#DAA520', name: 'Goldenrod' },
        { hex: '#8B7765', name: 'Warm Brown' },
        { hex: '#808000', name: 'Olive' },
        { hex: '#6B8E23', name: 'Olive Drab' },
        { hex: '#556B2F', name: 'Dark Olive Green' },
        { hex: '#8B4513', name: 'Saddle Brown' },
      ],
      accents: [
        { hex: '#FF8C00', name: 'Dark Orange' },
        { hex: '#FF7F50', name: 'Coral' },
        { hex: '#FF6347', name: 'Tomato' },
        { hex: '#BDB76B', name: 'Dark Khaki' },
        { hex: '#9ACD32', name: 'Yellow Green' },
        { hex: '#228B22', name: 'Forest Green' },
      ],
      metals: [
        { hex: '#FFD700', name: 'Gold' },
        { hex: '#B8860B', name: 'Dark Goldenrod' },
        { hex: '#CD7F32', name: 'Bronze' },
      ],
    }
  },

  deepAutumn: {
    id: 'deep-autumn',
    name: 'Deep Autumn',
    characteristics: 'Warm undertone with depth. Rich, intense, and dramatic.',
    celebs: 'Eva Mendes, Penelope Cruz, Sofia Vergara',
    bestFor: 'Deep, warm, rich colours',
    avoid: 'Light, cool, or pastel colours',
    colors: {
      neutrals: [
        { hex: '#F5E6D3', name: 'Cream' },
        { hex: '#D4C4A8', name: 'Buff' },
        { hex: '#B8A07C', name: 'Camel' },
        { hex: '#8B7355', name: 'Coffee' },
        { hex: '#6B4F3A', name: 'Mocha' },
        { hex: '#4A3728', name: 'Dark Brown' },
        { hex: '#352518', name: 'Espresso' },
        { hex: '#1C1008', name: 'Almost Black' },
      ],
      coreColors: [
        { hex: '#8B0000', name: 'Dark Red' },
        { hex: '#A52A2A', name: 'Brown' },
        { hex: '#B22222', name: 'Fire Brick' },
        { hex: '#CC5500', name: 'Burnt Orange' },
        { hex: '#8B4513', name: 'Saddle Brown' },
        { hex: '#556B2F', name: 'Dark Olive' },
        { hex: '#2F4F4F', name: 'Dark Slate Grey' },
        { hex: '#006400', name: 'Dark Green' },
        { hex: '#8B008B', name: 'Dark Magenta' },
        { hex: '#4B0082', name: 'Indigo' },
      ],
      accents: [
        { hex: '#DC143C', name: 'Crimson' },
        { hex: '#FF4500', name: 'Orange Red' },
        { hex: '#FF8C00', name: 'Dark Orange' },
        { hex: '#DAA520', name: 'Goldenrod' },
        { hex: '#228B22', name: 'Forest Green' },
        { hex: '#008B8B', name: 'Dark Cyan' },
      ],
      metals: [
        { hex: '#B8860B', name: 'Dark Gold' },
        { hex: '#CD7F32', name: 'Bronze' },
        { hex: '#8B4513', name: 'Copper' },
      ],
    }
  },

  // ============ WINTER ============
  deepWinter: {
    id: 'deep-winter',
    name: 'Deep Winter',
    characteristics: 'Cool undertone with high contrast. Bold, dramatic, and striking.',
    celebs: 'Anne Hathaway, Liv Tyler, Sandra Bullock',
    bestFor: 'Deep, cool, high-contrast colours',
    avoid: 'Warm, muted, or earthy colours',
    colors: {
      neutrals: [
        { hex: '#FFFFFF', name: 'Pure White' },
        { hex: '#F5F5F5', name: 'White Smoke' },
        { hex: '#D3D3D3', name: 'Light Grey' },
        { hex: '#A9A9A9', name: 'Dark Grey' },
        { hex: '#696969', name: 'Dim Grey' },
        { hex: '#404040', name: 'Charcoal' },
        { hex: '#1C1C1C', name: 'Almost Black' },
        { hex: '#000000', name: 'Black' },
      ],
      coreColors: [
        { hex: '#191970', name: 'Midnight Blue' },
        { hex: '#000080', name: 'Navy' },
        { hex: '#4B0082', name: 'Indigo' },
        { hex: '#800080', name: 'Purple' },
        { hex: '#8B0000', name: 'Dark Red' },
        { hex: '#006400', name: 'Dark Green' },
        { hex: '#008B8B', name: 'Dark Cyan' },
        { hex: '#2F4F4F', name: 'Dark Slate Grey' },
        { hex: '#483D8B', name: 'Dark Slate Blue' },
        { hex: '#4A0505', name: 'Oxblood' },
      ],
      accents: [
        { hex: '#DC143C', name: 'Crimson' },
        { hex: '#C71585', name: 'Medium Violet Red' },
        { hex: '#8A2BE2', name: 'Blue Violet' },
        { hex: '#00CED1', name: 'Dark Turquoise' },
        { hex: '#228B22', name: 'Forest Green' },
        { hex: '#FF1493', name: 'Deep Pink' },
      ],
      metals: [
        { hex: '#C0C0C0', name: 'Silver' },
        { hex: '#E5E4E2', name: 'Platinum' },
        { hex: '#FFFFFF', name: 'White Gold' },
      ],
    }
  },

  trueWinter: {
    id: 'true-winter',
    name: 'True Winter',
    characteristics: 'Cool and clear. Icy, crisp, and dramatic.',
    celebs: 'Lupita Nyongo, Dita Von Teese, Lucy Liu',
    bestFor: 'Cool, clear, high-contrast colours',
    avoid: 'Warm, muted, or dusty colours',
    colors: {
      neutrals: [
        { hex: '#FFFFFF', name: 'Pure White' },
        { hex: '#F0F0F0', name: 'Snow' },
        { hex: '#BEBEBE', name: 'Silver' },
        { hex: '#808080', name: 'Grey' },
        { hex: '#505050', name: 'Charcoal' },
        { hex: '#303030', name: 'Dark Charcoal' },
        { hex: '#101010', name: 'Near Black' },
        { hex: '#000000', name: 'Black' },
      ],
      coreColors: [
        { hex: '#0000CD', name: 'Medium Blue' },
        { hex: '#4169E1', name: 'Royal Blue' },
        { hex: '#6A5ACD', name: 'Slate Blue' },
        { hex: '#9400D3', name: 'Dark Violet' },
        { hex: '#FF0000', name: 'Red' },
        { hex: '#FF00FF', name: 'Magenta' },
        { hex: '#00FF00', name: 'Lime' },
        { hex: '#00FFFF', name: 'Cyan' },
        { hex: '#FF69B4', name: 'Hot Pink' },
        { hex: '#1E90FF', name: 'Dodger Blue' },
      ],
      accents: [
        { hex: '#FF0000', name: 'True Red' },
        { hex: '#0000FF', name: 'True Blue' },
        { hex: '#00FF00', name: 'True Green' },
        { hex: '#FFFF00', name: 'True Yellow' },
        { hex: '#FF00FF', name: 'Fuchsia' },
        { hex: '#00FFFF', name: 'Aqua' },
      ],
      metals: [
        { hex: '#C0C0C0', name: 'Silver' },
        { hex: '#E8E8E8', name: 'Platinum' },
        { hex: '#FFFFFF', name: 'White Gold' },
      ],
    }
  },

  brightWinter: {
    id: 'bright-winter',
    name: 'Bright Winter',
    characteristics: 'Cool with warmth. Vivid, striking, and dynamic.',
    celebs: 'Megan Fox, Katy Perry, Courteney Cox',
    bestFor: 'Bright, clear, cool-based colours',
    avoid: 'Muted, dusty, or overly warm colours',
    colors: {
      neutrals: [
        { hex: '#FFFFFF', name: 'Pure White' },
        { hex: '#F8F8FF', name: 'Ghost White' },
        { hex: '#C0C0C0', name: 'Silver' },
        { hex: '#808080', name: 'Grey' },
        { hex: '#404040', name: 'Charcoal' },
        { hex: '#202020', name: 'Near Black' },
        { hex: '#0F0F0F', name: 'Rich Black' },
        { hex: '#000000', name: 'Black' },
      ],
      coreColors: [
        { hex: '#FF1493', name: 'Deep Pink' },
        { hex: '#FF69B4', name: 'Hot Pink' },
        { hex: '#00BFFF', name: 'Deep Sky Blue' },
        { hex: '#1E90FF', name: 'Dodger Blue' },
        { hex: '#00FF7F', name: 'Spring Green' },
        { hex: '#7FFF00', name: 'Chartreuse' },
        { hex: '#FF4500', name: 'Orange Red' },
        { hex: '#FFD700', name: 'Gold' },
        { hex: '#8A2BE2', name: 'Blue Violet' },
        { hex: '#9932CC', name: 'Dark Orchid' },
      ],
      accents: [
        { hex: '#FF0066', name: 'Bright Pink' },
        { hex: '#00CCFF', name: 'Bright Blue' },
        { hex: '#00FF66', name: 'Bright Green' },
        { hex: '#FF6600', name: 'Bright Orange' },
        { hex: '#CC00FF', name: 'Bright Purple' },
        { hex: '#FFFF00', name: 'Bright Yellow' },
      ],
      metals: [
        { hex: '#C0C0C0', name: 'Silver' },
        { hex: '#FFD700', name: 'Bright Gold' },
        { hex: '#E8E8E8', name: 'Platinum' },
      ],
    }
  },
};

// Export as array for easier iteration
export const seasonsList = Object.values(seasons);

// Get season by ID
export const getSeasonById = (id) => {
  return Object.values(seasons).find(s => s.id === id);
};

// Season categories for navigation
export const seasonCategories = [
  {
    name: 'Spring',
    description: 'Warm & Light',
    seasons: ['light-spring', 'true-spring', 'bright-spring'],
    gradient: 'linear-gradient(135deg, #FFB6A3, #98D8AA)',
  },
  {
    name: 'Summer',
    description: 'Cool & Soft',
    seasons: ['light-summer', 'true-summer', 'soft-summer'],
    gradient: 'linear-gradient(135deg, #B0C4DE, #DDA0DD)',
  },
  {
    name: 'Autumn',
    description: 'Warm & Muted',
    seasons: ['soft-autumn', 'true-autumn', 'deep-autumn'],
    gradient: 'linear-gradient(135deg, #CD853F, #556B2F)',
  },
  {
    name: 'Winter',
    description: 'Cool & Bright',
    seasons: ['deep-winter', 'true-winter', 'bright-winter'],
    gradient: 'linear-gradient(135deg, #191970, #FF1493)',
  },
];
