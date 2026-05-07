const html = `<!DOCTYPE html>
<html lang="zh">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Hello World</title>
    <style>
      body {
        margin: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        background: #f5f5f5;
        font-family: system-ui, sans-serif;
      }
      h1 {
        font-size: 3rem;
        color: #333;
      }
    </style>
  </head>
  <body>
    <h1>Hello World</h1>
  </body>
</html>`;

export const server = Bun.serve({
  port: 8086,
  fetch() {
    return new Response(html, {
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  },
});

console.log(`Server running at http://localhost:${server.port}`);
