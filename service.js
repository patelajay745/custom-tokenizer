export class CreateTokenizer {
  constructor(vocab) {
    this.vocab = vocab;
  }

  tokenize(input = "") {
    const ss = input.split(/(\s+|[.,!?;:()"'`])/);
    const tokens = ss.filter((s) => s.trim().length > 0);
    return tokens;
  }
  encode(text = "") {
    const tokens = this.tokenize(text);
    return tokens.map((token) => this.vocab[token] ?? this.vocab["[UNK]"]);
  }
  decode(tokens = "") {
    return tokens.map((token) =>
      Object.keys(this.vocab).find((key) => this.vocab[key] === token)
    );
  }
}
