const colorNames = {
  "#000000": "Black",
  "#000080": "Navy Blue",
  "#0000FF": "Blue",
  "#006400": "Dark Green",
  "#008000": "Green",
  "#008080": "Teal",
  "#00FFFF": "Cyan",
  "#00FF00": "Lime",
  "#40E0D0": "Turquoise",
  "#4B0082": "Indigo",
  "#800000": "Maroon",
  "#800080": "Purple",
  "#808000": "Olive",
  "#808080": "Gray",
  "#A52A2A": "Brown",
  "#ADD8E6": "Light Blue",
  "#C0C0C0": "Silver",
  "#D2691E": "Chocolate",
  "#D3D3D3": "Light Grey",
  "#DC143C": "Crimson",
  "#FF0000": "Red",
  "#FF00FF": "Magenta",
  "#FF1493": "Deep Pink",
  "#FF4500": "Orange Red",
  "#FF69B4": "Hot Pink",
  "#FF7F50": "Coral",
  "#FF8C00": "Dark Orange",
  "#FFA500": "Orange",
  "#FFC0CB": "Pink",
  "#FFD700": "Gold",
  "#FFFF00": "Yellow",
  "#FFFFFF": "White",
  "#F0F8FF": "Alice Blue",
  "#FAEBD7": "Antique White",
  "#7FFFD4": "Aquamarine",
  "#F0FFFF": "Azure",
  "#F5F5DC": "Beige",
  "#FFE4C4": "Bisque",
  "#FFEBCD": "Blanched Almond",
  "#8A2BE2": "Blue Violet",
  "#A0522D": "Sienna",
  "#DEB887": "Burly Wood",
  "#5F9EA0": "Cadet Blue",
  "#7FFF00": "Chartreuse",
  "#6495ED": "Cornflower Blue",
  "#FFF8DC": "Cornsilk",
  "#9932CC": "Dark Orchid",
  "#E9967A": "Dark Salmon",
  "#8FBC8F": "Dark Sea Green",
  "#2F4F4F": "Dark Slate Gray",
  "#9400D3": "Dark Violet",
  "#FF00FF": "Fuchsia",
  "#DCDCDC": "Gainsboro",
  "#F8F8FF": "Ghost White",
  "#ADFF2F": "Green Yellow",
  "#F0FFF0": "Honeydew",
  "#CD5C5C": "Indian Red",
  "#FFFFF0": "Ivory",
  "#F0E68C": "Khaki",
  "#E6E6FA": "Lavender",
  "#FFF0F5": "Lavender Blush",
  "#7CFC00": "Lawn Green",
  "#FFFACD": "Lemon Chiffon",
  "#FAF0E6": "Linen",
  "#800000": "Maroon",
  "#66CDAA": "Medium Aquamarine",
  "#0000CD": "Medium Blue",
  "#BA55D3": "Medium Orchid",
  "#9370DB": "Medium Purple",
  "#3CB371": "Medium Sea Green",
  "#7B68EE": "Medium Slate Blue",
  "#00FA9A": "Medium Spring Green",
  "#48D1CC": "Medium Turquoise",
  "#C71585": "Medium Violet Red",
  "#191970": "Midnight Blue",
  "#F5FFFA": "Mint Cream",
  "#FFE4E1": "Misty Rose",
  "#FFE4B5": "Moccasin",
  "#FFDEAD": "Navajo White",
  "#FDF5E6": "Old Lace",
  "#6B8E23": "Olive Drab",
  "#EEE8AA": "Pale Goldenrod",
  "#98FB98": "Pale Green",
  "#AFEEEE": "Pale Turquoise",
  "#DB7093": "Pale Violet Red",
  "#FFEFD5": "Papaya Whip",
  "#FFDAB9": "Peach Puff",
  "#CD853F": "Peru",
  "#DDA0DD": "Plum",
  "#B0E0E6": "Powder Blue",
  "#BC8F8F": "Rosy Brown",
  "#4169E1": "Royal Blue",
  "#8B4513": "Saddle Brown",
  "#FA8072": "Salmon",
  "#F4A460": "Sandy Brown",
  "#2E8B57": "Sea Green",
  "#FFF5EE": "Sea Shell",
  "#A0522D": "Sienna",
  "#87CEEB": "Sky Blue",
  "#6A5ACD": "Slate Blue",
  "#708090": "Slate Gray",
  "#FFFAFA": "Snow",
  "#00FF7F": "Spring Green",
  "#4682B4": "Steel Blue",
  "#D2B48C": "Tan",
  "#D8BFD8": "Thistle",
  "#FF6347": "Tomato",
  "#EE82EE": "Violet",
  "#F5DEB3": "Wheat",
  "#F5F5F5": "White Smoke",
  "#9ACD32": "Yellow Green",
  "#333333": "Charcoal",
  "#36454F": "Charcoal",
};

/**
 * Converts a hex string to an RGB object.
 * @param {string} hex
 * @returns {{r: number, g: number, b: number}}
 */
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

/**
 * Calculates the Euclidean distance between two colors in RGB space.
 * @param {{r: number, g: number, b: number}} c1
 * @param {{r: number, g: number, b: number}} c2
 * @returns {number}
 */
function colorDistance(c1, c2) {
    return Math.sqrt(
        Math.pow(c1.r - c2.r, 2) +
        Math.pow(c1.g - c2.g, 2) +
        Math.pow(c1.b - c2.b, 2)
    );
}

/**
 * Finds the nearest color name for a given hex code.
 * @param {string} hex
 * @returns {string}
 */
function getColorName(hex) {
    if (colorNames[hex.toUpperCase()]) {
        return colorNames[hex.toUpperCase()];
    }

    const targetRgb = hexToRgb(hex);
    if (!targetRgb) return "Unknown";

    let minDistance = Infinity;
    let closestColorName = "Unknown";

    for (const [key, value] of Object.entries(colorNames)) {
        const currentRgb = hexToRgb(key);
        const distance = colorDistance(targetRgb, currentRgb);

        if (distance < minDistance) {
            minDistance = distance;
            closestColorName = value;
        }
    }

    return closestColorName;
}
