/**
 * Generate a 404 error page HTML
 * @param {string} url - The requested URL that was not found
 * @returns {string} HTML content for 404 page
 */
export function generate404Page(url) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Page Not Found</title>

  <style>
    /* Your CSS (layout E support) */
    .not-found {
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
      height:90vh;
    }
    .not-found__inner--wrap {
      max-width: 534px;
      margin: 0 auto;
      text-align: center;
    }
    .not-found__img--box {
      max-width: 534px;
      margin: 0 auto 20px;
    }
    .not-found__img--box img {
      display: block;
      width: 100%;
      height: auto;
      object-fit: cover;
    }
    .not-found__title {
      font-size: 2rem;
      margin: 0 0 10px;
      color: #222;
    }
    .not-found__subtitle {
      font-size: 1.25rem;
      margin: 0 0 10px;
      color: #444;
    }
    .not-found__description {
      font-size: 1rem;
      margin: 0 0 20px;
      color: #666;
      width: 85%;
      margin-left: auto;
      margin-right: auto;
    }
    .not-found__button--wrap {
      display: flex;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    .btn {
      display: inline-block;
      padding: 10px 20px;
      text-decoration: none;
      color: #fff;
      background: #007bff;
      border-radius: 4px;
      font-weight: bold;
      cursor: pointer;
    }
    .btn-secondary {
      background: #6c757d;
    }
  </style>
</head>

<body>
  <div class="not-found not-found--layoutE">
    <div class="not-found__inner--wrap">
      <!-- Error Image -->
      <div class="not-found__img--box">
        <img src="/Not-Found-layoutE.webp" alt="Error" />
      </div>

      <!-- Text Content -->
      <h1 class="not-found__title">Oops! Page Not Found</h1>
      <h2 class="not-found__subtitle">We can't find the page you're looking for.</h2>
      <p class="not-found__description">
        The page might have been moved, deleted, or you may have typed the wrong URL. Try clicking a button
        below to go back or return home.
      </p>

      <!-- Buttons -->
      <div class="not-found__button--wrap">
        <a href="javascript:history.back()" class="btn btn-secondary">Go Back</a>
        <a href="/" class="btn">Take Me Home</a>
      </div>
    </div>
  </div>
</body>
</html>`;
}

/**
 * Generate a 500 server error page HTML
 * @param {string} errorCode - The error code
 * @returns {string} HTML content for 500 page
 */
export function generate500Page(errorCode) {
    return `
        <!DOCTYPE html>
        <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>500 - Server Error</title>
                <style>
                    * {
                        margin: 0;
                        padding: 0;
                        box-sizing: border-box;
                    }
                    body {
                        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
                        min-height: 100vh;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        color: white;
                        text-align: center;
                        padding: 2rem;
                    }
                    .container {
                        z-index: 10;
                    }
                    .error-code {
                        font-size: 8rem;
                        font-weight: 700;
                        margin-bottom: 1rem;
                        text-shadow: 0 4px 20px rgba(0,0,0,0.2);
                    }
                    .message {
                        font-size: 1.5rem;
                        font-weight: 300;
                        opacity: 0.9;
                    }
                    .error-detail {
                        margin-top: 1rem;
                        font-size: 1rem;
                        opacity: 0.7;
                        font-family: 'Courier New', monospace;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="error-code">500</div>
                    <div class="message">INTERNAL SERVER ERROR</div>
                    <div class="error-detail">Error Code: ${errorCode}</div>
                </div>
            </body>
        </html>
    `;
}
