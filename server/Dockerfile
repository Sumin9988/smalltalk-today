# 서버를 "이삿짐 박스(컨테이너 이미지)"로 포장하는 설명서예요.
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
# (선택) 회사 프록시처럼 인증서가 따로 필요한 곳에서 빌드할 때만 ca 비밀값을 넘겨요
RUN --mount=type=secret,id=ca,required=false \
    if [ -f /run/secrets/ca ]; then export npm_config_cafile=/run/secrets/ca; fi; \
    npm ci --omit=dev
COPY src ./src
COPY data ./data
USER node
EXPOSE 8080
HEALTHCHECK --interval=10s --timeout=3s CMD wget -qO- http://localhost:8080/api/health || exit 1
CMD ["node", "src/index.js"]
