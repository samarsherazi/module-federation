# React App with Module Federation

A simple React application configured for Module Federation, allowing it to be consumed by other applications (like Angular).

## Setup

Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm start
```

The app will be available at `http://localhost:3001`

## Build

Build for production:
```bash
npm run build
```

## Module Federation

This app exposes the `HelloWorld` component via Module Federation:
- Remote entry: `http://localhost:3001/remoteEntry.js`
- Exposed module: `./HelloWorld`

### Consuming from Angular

In your Angular application's `webpack.config.js`, add:

```javascript
new ModuleFederationPlugin({
  remotes: {
    reactApp: 'reactApp@http://localhost:3001/remoteEntry.js',
  },
  shared: {
    '@angular/core': { singleton: true, strictVersion: true },
    '@angular/common': { singleton: true, strictVersion: true },
    // ... other shared dependencies
  },
}),
```

Then in your Angular component, you can load the React component:

```typescript
import('reactApp/HelloWorld').then((module) => {
  // Use the React component
});
```

