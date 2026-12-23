# The Averato support bridge (github.com/averato/averato_support): no dependencies beyond Node.   docker build -t averato-support .
FROM node:22-slim
WORKDIR /app
COPY . ./
USER node
CMD ["node", "bridge.mjs"]
