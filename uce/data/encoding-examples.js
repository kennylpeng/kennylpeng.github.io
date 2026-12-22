// Binary outputs from the same UCE Gemma head. Text uses the bundled embedder.
// For the painting, mean-pool and normalize the full EmbeddingGemma 2 image
// hidden states before applying the head. No caption or text prompt was used.
window.uceSiteData = window.uceSiteData || {};
window.uceSiteData.encoding = {
  "model": "uce-gemma",
  "revision": "250b1e7efac4fc1ff47532fa998bb753738daa73",
  "dimensions": 62311,
  "concepts": [
    {
      "id": 2,
      "label": "Music and music-related content"
    },
    {
      "id": 16,
      "label": "Food and culinary topics"
    },
    {
      "id": 26,
      "label": "Healthcare and medical topics"
    },
    {
      "id": 44,
      "label": "Painting and painters"
    },
    {
      "id": 64,
      "label": "Employment and work"
    },
    {
      "id": 97,
      "label": "Romantic love and relationships"
    },
    {
      "id": 237,
      "label": "Dance and dancing"
    },
    {
      "id": 323,
      "label": "Christmas-related text and titles"
    },
    {
      "id": 771,
      "label": "Nurses and the nursing profession"
    },
    {
      "id": 983,
      "label": "Robots and robotics"
    },
    {
      "id": 1351,
      "label": "Ballet and ballet-related content"
    },
    {
      "id": 1614,
      "label": "Surprise and being surprised"
    },
    {
      "id": 1962,
      "label": "Climate change and global-warming discourse"
    },
    {
      "id": 2697,
      "label": "Combinatorial counting problems"
    },
    {
      "id": 21987,
      "label": "Combinatorial tilings of grids and polyominoes"
    },
    {
      "id": 43163,
      "label": "Appetite and changes in appetite"
    }
  ],
  "examples": [
    {
      "name": "Headline",
      "source": "Upworthy · headline:fde423cbcf337d40",
      "text": "I Was Delightfully Shocked Hearing This Hilariously Twisted Climate Change Christmas Carol",
      "active": [
        2,
        232,
        323,
        1614,
        1962,
        37638,
        40111,
        40454,
        40615,
        50625,
        58382,
        58749,
        58965
      ]
    },
    {
      "name": "Interview",
      "source": "Anthropic · r1-ne2plzru",
      "text": "I work at a nursing care facility, and I want care robots to be a normal thing.",
      "active": [
        26,
        64,
        771,
        983,
        1408,
        2713,
        38979
      ]
    },
    {
      "name": "Artwork",
      "source": "WikiArt",
      "image": "selected-artwork-images/Concept 27532 - Ballet and ballet-related content/01_41_0539.jpg",
      "alt": "Ballet dancers resting together in white tutus",
      "embeddingRevision": "914f7f89142e33e77833254d9c9b90c3cef7303b",
      "active": [
        44,
        237,
        551,
        1131,
        1351,
        5240,
        5520,
        27673,
        37607,
        46608
      ]
    },
    {
      "name": "Math",
      "source": "MathNet · 0hz3",
      "text": "How many ways are there to cover a $3 \\times 8$ rectangle with 12 identical dominoes?",
      "format": "math",
      "active": [
        925,
        1848,
        1860,
        2697,
        4731,
        6724,
        6761,
        12463,
        21987,
        37477,
        37501,
        45164,
        45576,
        58351
      ]
    },
    {
      "name": "Shakespeare",
      "source": "Twelfth Night, Act I, Scene 1",
      "text": "If music be the food of love, play on,\nGive me excess of it; that, surfeiting,\nThe appetite may sicken and so die.",
      "format": "verse",
      "active": [
        2,
        16,
        97,
        829,
        3605,
        15573,
        37688,
        37953,
        42555,
        43163,
        59313
      ]
    }
  ]
};
