# Online Diff Viewer

## Client Creation

```bash
npm create vite@latest client -- --template react-ts
```

## Backend Creation

```bash
npm init -y
npm install express mongoose dotenv cors helmet morgan
npm install -D typescript ts-node ts-node-dev
npm install -D @types/node @types/express @types/cors @types/morgan
npx tsc --init
```