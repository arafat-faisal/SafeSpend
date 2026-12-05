# Initializing Next JS
```
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias="@/*"
```
issue found Folder Name was "SafeSpend" so error came then changed to "safespend"

then issue came directory needs to be empty  so I choosed to create the next.js app in a sub Folder

```
npx create-next-app@latest app --typescript --tailwind --eslint --app --src-dir --import-alias="@/*"
cd app
npm run dev
```