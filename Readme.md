# Custom Tokenizer

A simple JavaScript application that demonstrates **tokenization**, **encoding**, and **decoding** of text using a predefined vocabulary file (`vocab.json`).

## 📌 Features
- **Tokenization**: Splits text into individual tokens (words, punctuation, etc.).
- **Encoding**: Converts tokens into their numeric IDs based on a vocabulary file.
- **Decoding**: Converts numeric IDs back into tokens.


## ⚙️ How It Works
1. `vocab.json` contains a mapping of tokens to unique IDs, e.g.:
```json
{
  "The": 13434,
  "quick": 2123535,
  "brown": 33452552,
  "fox": 4234234,
  "[UNK]": 0
}
```

2. CreateTokenizer:

    - tokenize(text) → returns tokens from a string

    - encode(text) → converts tokens into their vocabulary IDs (unknown words → [UNK])

    - decode(ids) → maps IDs back to tokens


# Getting Started

1. Install Node.js

    Ensure you have Node.js v18+ installed.

2. Clone the repository

```
git clone https://github.com/your-username/custom-tokenizer.git
cd custom-tokenizer
```

3. Add your vocabulary file
Create vocab.json(or use provided):
```json
{
  "The": 13434,
  "quick": 65235,
  "brown": 51241,
  "fox": 867757,
  "jumps": 2123535,
  "[UNK]": 999999
}
```


4. Run the app
```bash
node app.js
```
Example Output:
```
[ 'The', 'quick', 'brown', 'fox', 'jumps', 'over', 'the', 'lazy', 'dog' ]
[ 13434, 65235, 51241, 867757, 2123535, 999999, 999999, 999999, 999999 ]
[ 'The', 'quick', 'brown', 'fox', 'jumps' ]
```

## ScreenShot

![1.png](1.png)

