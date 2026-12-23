# Log Detective

Sort events and group recurring failures across logs.

[Open tool](https://deepakdevlabs18.github.io/reverse-engineering-toolkit/log-detective/) · [All tools](https://github.com/DeepakDevLabs18/reverse-engineering-toolkit)

Select one or more text logs with ISO dates and times. Missing time zones default to UTC. Request spans measure first to last observation.

Select **Try a sample**, inspect the report, then clear the example and try your own input. Save a JSON report locally.

## Run locally

[Download ZIP](https://github.com/DeepakDevLabs18/log-detective/archive/refs/heads/main.zip), extract the folder and open **index.html**. No build or account required. The linked demo is hosted in the shared toolkit.

Inputs stay in your browser. Check reports for private data before sharing.

## Development

Run `node test.mjs` with Node 22 or later. The analysis lives in tool.js and the browser controls live in app.js.

[MIT license](LICENSE)
