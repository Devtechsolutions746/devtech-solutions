import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { PassThrough } from 'node:stream';
import { Provider } from 'react-redux';
import App from './App';
import { store } from './store';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';

export function render(path) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let renderError;
    const output = new PassThrough();
    output.on('data', (chunk) => chunks.push(chunk));
    output.once('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    output.once('error', reject);

    const stream = renderToPipeableStream(
      <StaticRouter location={path}>
        <Provider store={store}>
          <ThemeProvider>
            <ToastProvider>
              <App />
            </ToastProvider>
          </ThemeProvider>
        </Provider>
      </StaticRouter>,
      {
        onAllReady() {
          if (renderError) {
            reject(renderError);
            return;
          }
          stream.pipe(output);
        },
        onShellError: reject,
        onError(error) {
          renderError = error;
        },
      },
    );
  });
}
