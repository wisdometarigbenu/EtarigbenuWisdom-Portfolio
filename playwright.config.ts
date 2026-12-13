import {defineConfig} from '@playwright/test'
export default defineConfig({
 testDir:'./tests',testMatch:'*.spec.ts',workers:1,timeout:35000,
 use:{baseURL:process.env.TEST_URL||'http://localhost:3000',reducedMotion:'reduce'},
 projects:[{name:'chromium',use:{browserName:'chromium',launchOptions:{executablePath:process.env.CHROMIUM_PATH}}},{name:'firefox',use:{browserName:'firefox'}},{name:'webkit',use:{browserName:'webkit'}}]
})
