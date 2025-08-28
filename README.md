# Deno Vite
Example of native Deno project running React Vite application

## Getting Started
To execute the code, you will need to have [Deno](https://docs.deno.com/runtime/)
installed.

## React web applications 
Web applications are a bit more complex and require the use of the Vite dev server to build and preview. Vite will start a web dev server and use vite.config.ts located in the folder. Usually the entry point is `index.html` which imports the Typescript file and loads the rest of the application including CSS.
```sh
cd Counter
deno --allow-run ../shared/runViteDev.ts
```

## Run tests
Run all tests within a workspace
```sh
cd Counter
deno test
```

To run React tests run the appropriate task
```sh
cd Counter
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
