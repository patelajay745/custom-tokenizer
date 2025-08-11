import { CreateTokenizer } from "./service.js";
import { readFile } from "fs/promises";

const data = JSON.parse(await readFile("vocab.json", "utf8"));

const tokenizer = new CreateTokenizer(data);

console.log(
  "splited into tokens: ",
  tokenizer.tokenize("The quick brown fox jumps over the lazy dog.")
);
console.log(
  "Converted Tokens: ",
  tokenizer.encode("The quick brown fox jumps over the lazy dog.")
);
console.log(
  "Decoded text from tokens: ",
  tokenizer.decode([13434, 65235, 51241, 867757, 2123535])
);
