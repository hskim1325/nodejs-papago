# 실습
* root 계정이므로 명령어에 sudo 제외

1. node.js 설치
```
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
apt install -y nodejs
node --version
```

2. 라이브러리 설치
```
npm i dotenv express pg
```

3. 서버 실행
```
node index.js
```
