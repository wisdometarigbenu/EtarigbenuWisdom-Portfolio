import config from 'eslint-config-next/core-web-vitals'
import ts from 'eslint-config-next/typescript'
export default [...config,...ts,{rules:{'@next/next/no-img-element':'off'}}]
