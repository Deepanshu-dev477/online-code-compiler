export interface Language {
  id: string;
  label: string;
  wandboxCompiler: string;
  monacoLanguage: string;
  defaultCode: string;
  extension: string;
}

export const LANGUAGES: Language[] = [
  {
    id: "javascript",
    label: "JavaScript",
    wandboxCompiler: "nodejs-20.17.0",
    monacoLanguage: "javascript",
    extension: "js",
    defaultCode: `// JavaScript
console.log("Hello, World!");

const add = (a, b) => a + b;
console.log("2 + 3 =", add(2, 3));
`,
  },
  {
    id: "typescript",
    label: "TypeScript",
    wandboxCompiler: "typescript-5.6.2",
    monacoLanguage: "typescript",
    extension: "ts",
    defaultCode: `// TypeScript
const greet = (name: string): string => {
  return \`Hello, \${name}!\`;
};

console.log(greet("World"));
`,
  },
  {
    id: "python",
    label: "Python",
    wandboxCompiler: "cpython-3.12.7",
    monacoLanguage: "python",
    extension: "py",
    defaultCode: `# Python
def greet(name):
    return f"Hello, {name}!"

print(greet("World"))
print("2 + 3 =", 2 + 3)
`,
  },
  {
    id: "cpp",
    label: "C++",
    wandboxCompiler: "gcc-13.2.0",
    monacoLanguage: "cpp",
    extension: "cpp",
    defaultCode: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    cout << "2 + 3 = " << 2 + 3 << endl;
    return 0;
}
`,
  },
  {
    id: "c",
    label: "C",
    wandboxCompiler: "gcc-13.2.0-c",
    monacoLanguage: "c",
    extension: "c",
    defaultCode: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    printf("2 + 3 = %d\\n", 2 + 3);
    return 0;
}
`,
  },
  {
    id: "java",
    label: "Java",
    wandboxCompiler: "openjdk-jdk-22+36",
    monacoLanguage: "java",
    extension: "java",
    defaultCode: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        System.out.println("2 + 3 = " + (2 + 3));
    }
}
`,
  },
  {
    id: "rust",
    label: "Rust",
    wandboxCompiler: "rust-1.82.0",
    monacoLanguage: "rust",
    extension: "rs",
    defaultCode: `fn main() {
    println!("Hello, World!");
    println!("2 + 3 = {}", 2 + 3);
}
`,
  },
  {
    id: "go",
    label: "Go",
    wandboxCompiler: "go-1.23.2",
    monacoLanguage: "go",
    extension: "go",
    defaultCode: `package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
    fmt.Println("2 + 3 =", 2+3)
}
`,
  },
  {
    id: "bash",
    label: "Bash",
    wandboxCompiler: "bash",
    monacoLanguage: "shell",
    extension: "sh",
    defaultCode: `#!/bin/bash
echo "Hello, World!"
echo "2 + 3 = $((2 + 3))"
`,
  },
];

export const DEFAULT_LANGUAGE = LANGUAGES[0];
