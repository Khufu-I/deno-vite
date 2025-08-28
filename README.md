# Interviews
This is a set of interview questions that are asked by different companies. Some of the questions are more algorithm focused others are frontend focused. There are also some System design questions. The repository is structured as a monorepo where each folder is specific to a company and contains one or more questions. Each question can either be a single file (i.e. algorithm questions) or a workspace of multiple files (i.e. frontend questions).

## Getting Started
To execute the code, you will need to have [Deno](https://docs.deno.com/runtime/)
installed.

## Run code
Questions that consist of a single file can directly be executed using Deno using a simple command.
```sh
cd Leetcode
deno groupAnagrams.ts
```

## React web applications 
Web applications are a bit more complex and require the use of the Vite dev server to build and preview. Vite will start a web dev server and use vite.config.ts located in the folder. Usually the entry point is `index.html` which imports the Typescript file and loads the rest of the application including CSS.
```sh
cd Lyft
deno --allow-run ../shared/runViteDev.ts
```

## Run tests
Run all tests within a workspace
```sh
cd Leetcode
deno test
```

To run React tests run the appropriate task
```sh
cd Homebase
deno test ToDoList_test.tsx
```

## Debug
Open [chrome://inspect](chrome://inspect) in Chrome and set a breakpoint in the code
```sh
deno --inspect-brk main.ts
```


## Developer commands
| Description | Command|
|--------|-------------|
| Format | `deno fmt`  |
| Lint   | `deno lint` |
| Test   | `deno test` |

## Project Structure
```sh
. 
├── shared 
├── Amazon
├── Leetcode
└── ViteReact 
```

# Interview Prep
- [Frontend practise questions](https://www.greatfrontend.com/questions)
- [leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)
- [leetcode-company-wise-problems](https://github.com/liquidslr/leetcode-company-wise-problems)

# References
- [Startup pre IPO pricing](https://forgeglobal.com/figma_stock/#financingsAndValuations)
- https://1drv.ms/f/s!ApxeKwKDVeMZlvlwEUgjFMn-qcHJfQ?e=Mur42J
- https://github.com/codecrafters-io/build-your-own-x?tab=readme-ov-file#build-your-own-database
- https://github.com/jwasham/coding-interview-university
- https://neetcode.io/roadmap
- https://leetcode.com/problems/length-of-the-longest-valid-substring/
- [AI Code Editor](https://www.cursor.com)
- [Real-time assistance for interviews](https://www.senseicopilot.com)
- [Job application AI](https://www.applyhero.ai)
