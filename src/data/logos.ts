// 本地标志种子源（原站收录的品牌 + 矢量源码 + 官方调色板）。
// 运行时不再引用本文件：scripts/import-library.ts 会读取这里的 LOGOS，
// 与多来源合并去重后生成 src/data/library.generated.json，再由 seed-db 写入 SQLite。
// 说明：设计理念/视觉规范模板已整体下线，本文件仅保留色彩安全算法与种子数据。
import type { LogoItem } from '../server/types';
import { getSafeBrandColors } from '../server/colors';

export type { LogoItem };
export { getSafeBrandColors };

export const LOGOS: LogoItem[] = [
  {
    "id": "alipay",
    "slug": "alipay",
    "name": "支付宝",
    "enName": "Alipay",
    "svgFile": "alipay.svg",
    "category": "platform",
    "categoryName": "主流互联网平台",
    "brandColor": "#1677FF",
    "description": "支付宝（Alipay）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "支付宝",
      "Alipay",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "主流互联网平台",
      "alipay"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .cls-1 {\n        isolation: isolate;\n      }\n\n      .cls-2 {\n        fill: none;\n      }\n\n      .cls-2, .cls-3, .cls-4, .cls-5 {\n        stroke-width: 0px;\n      }\n\n      .cls-6 {\n        clip-path: url(#clippath-1);\n      }\n\n      .cls-3 {\n        fill: url(#_2);\n      }\n\n      .cls-4 {\n        fill: url(#_4);\n      }\n\n      .cls-5 {\n        fill: #1677ff;\n      }\n\n      .cls-7 {\n        clip-path: url(#clippath);\n      }\n    </style>\n    <linearGradient id=\"_4\" data-name=\"4\" x1=\"21.32\" y1=\"684.24\" x2=\"34\" y2=\"706.21\" gradientTransform=\"translate(5.15 770) scale(1 -1)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\"0\" stop-color=\"#1677ff\" stop-opacity=\".8\"/>\n      <stop offset=\".16\" stop-color=\"#0c6bfc\" stop-opacity=\".89\"/>\n      <stop offset=\".36\" stop-color=\"#0562fa\" stop-opacity=\".95\"/>\n      <stop offset=\".6\" stop-color=\"#015df8\" stop-opacity=\".99\"/>\n      <stop offset=\"1\" stop-color=\"#005bf8\"/>\n    </linearGradient>\n    <clipPath id=\"clippath\">\n      <path class=\"cls-2\" d=\"M24.26,60.65c7.91,0,15.49,3.36,22.86,7.74,3.51,2.09,6.97,4.4,10.41,6.7,9.77,6.54,19.23,12.9,28.68,13.22-15.18-.55-20.71-17.71-33.36-28.55-8.41-3.96-16.81-7.32-27.13-7.32-12.17,0-20.73,7.92-20.73,17.99s8.75,17.9,20.73,17.9c8.82.03,17.44-2.58,24.76-7.5-12.75,8.2-40.05,2.86-40.05-10.41,0-5.67,6.25-9.77,13.82-9.77Z\"/>\n    </clipPath>\n    <clipPath id=\"clippath-1\">\n      <rect class=\"cls-2\" x=\"3.94\" y=\"51.38\" width=\"83.34\" height=\"38.01\"/>\n    </clipPath>\n    <linearGradient id=\"_2\" data-name=\"2\" x1=\"47.71\" y1=\"695.95\" x2=\"89.85\" y2=\"695.95\" gradientTransform=\"translate(5.15 770) scale(1 -1)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\".12\" stop-color=\"#1677ff\"/>\n      <stop offset=\".29\" stop-color=\"#1677ff\" stop-opacity=\".85\"/>\n      <stop offset=\".51\" stop-color=\"#1677ff\" stop-opacity=\".7\"/>\n      <stop offset=\".7\" stop-color=\"#1677ff\" stop-opacity=\".59\"/>\n      <stop offset=\".87\" stop-color=\"#1677ff\" stop-opacity=\".52\"/>\n      <stop offset=\"1\" stop-color=\"#1677ff\" stop-opacity=\".5\"/>\n    </linearGradient>\n  </defs>\n  <path class=\"cls-5\" d=\"M79.52,23.82h-24.48v-11.47c0-.37-.3-.67-.66-.67,0,0,0,0-.01,0-9.94,0-12.11,2.45-12.11,5.65v6.5h-23.23c-1.39,0-1.99,3.21-1.99,5.48,0,.37.29.68.66.69,0,0,0,0,0,0h24.56v8.13h-16.28c-1.39,0-2,3.31-1.99,5.5,0,.37.3.66.66.66,0,0,0,0,0,0h32.69c-.58,5.38-2.1,10.62-4.48,15.48,4.01,1.89,8.03,3.92,12.26,5.8,4.94-7.94,7.95-17.03,8.01-26.1,0-.74-.59-1.34-1.32-1.34,0,0,0,0-.01,0h-16.75v-8.13h23.16c1.39,0,1.99-3.08,1.99-5.48,0-.37-.29-.68-.66-.69,0,0,0,0-.01,0Z\"/>\n  <path class=\"cls-4\" d=\"M10.43,70.43c-.02,13.27,27.34,18.62,40.07,10.39,2.51-1.69,4.86-3.61,7.01-5.74-.42-.29-2.6-1.87-5.1-3.49-1.83-1.19-3.88-2.36-5.3-3.2-15.23,17.59-36.68,12.93-36.68,2.04Z\"/>\n  <g class=\"cls-7\">\n    <g class=\"cls-6\">\n      <image class=\"cls-1\" width=\"818\" height=\"374\" transform=\"translate(3.91 51.35) scale(.1)\" xlink:href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAzIAAAFxCAYAAACoZp3GAAAACXBIWXMAAGyTAABskwEmIL9FAAAgAElEQVR4nO3dW49l6XkX8GeP8hVwxme7rzLG+IBjO+4G4mQK+XbGAgECJRLEzUHB4NgFlj8AGqmdgAAhNLnknplbpJ5wUleccEOunKuyuXPmSxQXu1b32qvW+fi+a/1+Uquq1l6nalXtWv/1PO+7Tnd3d3cBC3r2/Pzx5jbixe2250Karq/OH588inj8aNtzAQDSdzqdTidBhrkVgUVwYYpyqCmCDgBAhCDDTAQX1qR6AwAIMowiuJCaItQINwBwDIIMvRWhpRjvAqlTuQGA/RJkaFWEFuGFvSjCjTE3AJA3QYYHnj3XMsZxaEkDgDwJMkSE8AIFwQYA8iDIHNjN/XgX4QWaCTYAkCZB5mAM2IdpPNsGANIgyBzEs+fCCyzl+krFBgDWJsjsmNYxWJ9WNABYhyCzQwbuQzpM9wwAyxBkdsLYF0ifag0AzEeQyZz2MciXag0AjCfIZEr7GOyPSQMAoD9BJjNmH4NjEGoAoJ0gkwkBBo5LCxoAPCTIJE6AAcqKKo1QA8DRCTKJEmCALkINAEcmyCRGgAHGMq4GgCMRZBIhwABzUakB4AgEmY0JMMCShBoA9kqQ2YgHWQJrE2oA2BNBZgNvvyvAANsSagDInSCzIm1kQIqEGgByJMis4OY24q13tz4LgG5mPgMgF4LMgoyDAXIm1ACQMkFmIdrIgL3QegZAigSZmanCAHv25D7QqNIAsDVBZkaqMMCRaD0DYEuCzAwM5geOTOsZAFsQZCbyTBiAV7SeAbAWQWYkVRiAdtdXqjQALEeQGcFYGID+VGkAWIIgM4AZyQCmUaUBYC6CTE9ayQDmo0oDwFSCTA8G9AMsR5UGgDEEmRaqMADrUaUBYAhBpoEQA7AdVRoAuggyNbSSAaRBlQaAJoJMhRADkJ4nj85hRpUGgIIgc08rGUAetJ0BECHIRIQHXALkSNsZwLEdPshoJQPIm7YzgGM6dJARYgD25frqVbABYN8OG2SEGID90nYGsH+HCzIG9QMci8kBAPbpUEFGiAE4LoEGYF8OE2SEGAAijKMB2ItDBBkhBoAq42gA8rb7IOMZMQC0EWgA8rTrIGNmMgCGMI4GIB+7DTJCDABjCTQA6dtlkBFiAJiDQAOQrt0FGSEGgLkZRwOQnl0FGSEGgCUJNADp2E2QEWIAWEvxHBptZwDb2UWQEWIA2IpxNADbyD7ICDEApECgAVhX1kHm5jbirXe3PgsAeOX66lXrGQDLyTbICDEApMzEAADLyjLICDEA5EKgAVhGdkFGiAEgV8bRAMwnqyAjxACwBwINwHRZBZmP/HDrMwCA+Qg0AONlE2RMswzAXhlHAzBcFkFGiAHgCJ48injv6dZnAZCH0+l0em3rk2jz7LkQA8AxvLg937y78XcPoJdkKzIG9wNwVO8/1WoG0CbZiowQA8CRvaUyA9ApyYqMGcoAwMxmAE2SrMi8rRIDABFxHivq7yJAvaSCjMH9AHCpmAQAgEvJBJmb23OQAQAumdEM4KFkxsgYFwMA3cxoBpDQGBklcwDox4xmAGebBxnjYgBgGGEGYOMgY1wMAIwjzABHt+kYGeNiAGAaY2aAI9p0jIxxMQAw3Vvv+psKHNMmQebm1rgYAJiLZ80AR7RJa5mWMgCY35NHEe893fosAJa3SWuZO0YAsAyVGeBIVg0yWsoAYFnCDHAUq7aWaSkDgHVoMwP2bNXWMneHAGA9KjPA3q0SZLSUAcD6hBlgz1YJMs+er3EUAKDqxe25tfvGDUVgZxYPMs+eq8YAwNbeeleYAfZl8cH+BvgDQDrefxrx+NHWZwEwzeKD/fXlAkBaVGaAvVgsyBjgDwBpEmaAPVgsyBjgDwDpEmaA3C0SZAzwB4D0CTNAzhYZ7G+APwDkwwQAQG5Op9Ppl+beqZYytvbkUfMf5OureY/VdyyYMWNAyt56V5gB8jN7RUY1hiVVQ8rcwWRtdcFf6AG2IswAuTidTqdZg8yz5yoyzKMcUNoqLEdR/r3yOwYsSZgBcjBrkLm5PZemYagiqAgsw5VDjUoOMIcnjyLee7r1WQC0mzXIvP2uiyi6lcNK7m1hKSuHGgEHGEqYAVI3W5BRjaGJaktayqFGixrQRpgBUjZbkFGNoayotKi45KEINCo3QJUwA6RqliCjGoOqy76o2gBlwgyQolmCjGrMMRWhRdXlGIpAI9jAMQkzQGpmCTKeG3McwguFomqjHQ2OQ5gBUjI5yHhuzDFcXwkvtCsCjfcD2DdhBkjF5CCjGrNfT+4rL8a8MMaz56o1sFfCDJCCSUFGNWafVF+Ym2oN7I8wA2xtUpBRjdkPY19Yi7E1sB9ufAFbGh1kVGP2QfsYWzMbGuTt/af+hgDbGB1kVGPyJsCQIi1okCdhBtjCqCDjAZj5EmDIhVADeRFmgLWNCjIegJkfAYacCTWQB2EGWNOoIKOtLB8CDHsj1EDahBlgLYODjEH++TCbDHt3cx9oVIghLcIMsIbBQUY1Jn0CDEfkAZyQDs+YAdYwKMgY5J82fzjgTKiB7fmbBCxtUJAxyD9dyvhQTzssbEeYAZY0KMhoK0uPPxLQj/E0sA1/p4Cl9A4y7mqmRxUGxvF+BusSZoAlnE6n02t9VrxxFzMZTx5FfPiOEANjXV+df4fef3r+fQKWZcp0YCm9KjLaytKgCgPLUKWB5fkbBsypV2uZP/Db82BLWIexNLAsYQaYS68gY7aybekthm24iQPLEGaAOfQKMtrKtuPhlrA9z6WBeblBB8yhM8i4I7kdd6wgLUWY8Z4I0wkzwFSdQUZb2fqMh4H0qdLAdMIMMEVnkNFWti5v6pAXkwPANP7uAWO1PkdG+8S6vJlDfh7f/956Jg2M8+LWs+qA8RorMtrK1iPEwH4YWwjDGRcKDNXaWqatbB1CDOyTQAPDCDPAEI2tZcq86xBiYL+uryI+fMcU6tDXW++6/gCGqQ0yWsqWJ8TAMRSBxjga6KaKCQyhIrMBIQaOx8QA0O3F7XmMLkAftWNkjI9ZjhADRJi6Gdr4Wwl0qR0jo6y7HG/MQKGo0BhHAw+Zlhnoo/E5MsxLiAGamBgAHjL4H+jyoLVMW9kyTCsJ9GXqZnjF30+gTuP0y8zLmzAwhAoNvCLUA00ugow3i/ldXwkxwDgCDZjJDGimIrOgJ49cgADTCTQcnTAD1LkIMgbVzcvgfmBOAg1HZiYzoOoiyHiewXzeF2KAhQg0HJWZzICyl0HGG8N8jIsB1iDQcETCDFB4GWRUY+ZhXAywNoGGozE5ERBhsP/sXEgAWxFoOAqD/4GI0gMxPQhzuiePDPAH0uHBmuydv7twXB6IOTNvpkBKVGjYOzOZwbEJMjMxSxmQquur83vUE5OQsEMG/8NxvRah9WCqJ4/MUgak7fF9C45Awx4JM3BMKjIz0LYB5EKgYa/clIXjEWQmUo0BclQEGjdi2AszmcHxnO7u7u7MWDbe+08FGSB/ZjhjL8xkBsdg1rKJVGOAvTDDGXthJjM4DkFmAn/wgb0xwxl7YPA/HMNrWgnGUY0B9sqEAOyB6xvYPxWZkYQYYO8EGnJm8D/snyAzkrYy4CjMcEauXtyqzMCeCTIjuDMJHJEJAcjRs+fGy8BeveaXezhtZcCRmRCA3Bj8D/t0+kv/+u5u65PIzYfvbH0GAGm4uW/deeEikcR5vgzsi+fIjKClAuAV42fIhcH/sD+CDACTGT9DDgz+h30RZAbyRxqgmfEzpM7gf9gPQQaAWXn+DKl7S4sZ7IIgM4BqDEB/xs+QMuNlIH+CzADuLAIMV4yf8R5KSgz+h/wJMgN4fgzAeNrNSM2LW+NlIGeCDACrKY+fgRR4WCbkS5DpSY83wHwePzJdM+kw+B/yJMgAsBnTNZMK42UgP4IMAJvSbkYKPCwT8iPI9ORuIcCytJuxNQ/LhLwIMj2ZsQxgHdrN2JLB/5APQQaA5Gg3Y0tazCAPggwAySrazVRnWJOHZUIeBBkAkudhmqzN4H9InyADQBaKdjOTAbAWg/8hbYIMAFm5vtJuxnoM/od0CTIAZEm7GWvRYgZpEmR60MYAkCbtZqzB4H9IkyADQPY8e4alvbjVYgapEWQA2AXPnmFpxstAWgSZHvTGAuSjePaMdjOW8JYWM0iGIAPALmk3YynGy0AaBBkAdstkACzB4H9IgyADwO6pzjA3g/9he4IMAIegOsPcDP6HbQkyABzK9dV5MgDVGeZg8D9sR5DpyR0XgH0xVTNzMV4GtiHI9PRCkAHYnWKqZtUZpnhx61ENsAVBBoDDK6ozAg1jPXuuewPWJsj05M0JYN9MBsBUBv/DugSZnrSWARyDqZqZQosZrEeQAYAK1RnG8rBMWI8gM4ByMcCxqM4whsH/sA5BZgDtZQDHU1RnTNXMEAb/w/IEGQDowVTNDGXwPyxLkBlAmRgA1RmGcO0AyxFkAGAg1Rn6MvgflvOaN+Fh3FkBoOBBmvTx4laLGSzhtcfefAFgNFM104fxMjA/rWUDqcgAUMdUzXR5S4sZzEqQAYCZqM7QxXgZmI8xMiOoygDQ5vrKZADUM/gf5mOMzAh6XAHow1TN1DH4H+ahtWwEb0AA9GWqZuoY/A/TvRbhzXWMF958ABhAdYYqg/9hmtcizneLGMY4GQCGUp2hyngZGE9r2QRKwgCMoTpD4cWtm6MwliAzgTceAMZSnaHw7LmbozDG6e7u7i4i4iM/3PpU8vThO1ufAQC5u7k1XoJzlU67P/RzOp1OKjITqcoAMJXqDBGuKWCol0HGm+c43nQAmIuxM8fmYZkwzMsgo5Q5njADwFxUZ47N4H/oT0VmBt5wAJib6sxxGfwP/ajIzESYAWBuqjPH9da7wgx0Mdh/Jt5sAFiK6swxuUkK7S6CzPXVVqeRvxe3wgwAy1GdOR6D/6GdisyM3DkBYGlFdUagOQY3SqHZRZDxpjiNmUYAWMPjR+dAo5PiGIyXgXqnu7u7u/KCj/xwq1PZjw/f2foMADiKm/ubaC9c6O6e6wt45XQ6nR60lqnKTKefFYC1qM4ch+sLuPQgyJiGeTr9rACs7frK2Jm9M/gfLj0IMu7ozMNYGQDWpjqzf8bjwitmLVuINxoAtqI6s2/Pnuv8gIiGIONOzjy80QCwFdWZfTOTGajILE5VBoAtqc7sl2sMju7B9MsF0zDP5/rKHTEAtvfsuYvfvXlyX3mDo6mdfrngzs18tJgBkALVmf0xkxlH1hhkTMM8L3fAAEiBsTP747EPHJWKzErcMQEgJaoz+2LwP0ekIrMid0wASInqzL685YYpB9M6a5k3tvm5YwJAalRn9kP3B0fSGmS8oS3DHRMAUqM6sw9a2TmS1iCjvWw53mQASJHqTP5e3JpkiGPofCCmOzPLcMcEgFSpzuTPox84gs4g447MctwxASBlqjN5My6XvTvd3d3dda30kR+ucSrH9f5TbXwApO3ZczffcvXhO1ufAczvdDqdOisyEUrLS3PHBIDUqc7kSys7e9WrIhOhKrMGlRkAcqA6k58n9+OeYC96V2Qi3IFZg8oMADlQncmPh3KzR72DjPaydQgzAOTAzGb5cY3B3vRuLYvQXrYmbWYA5OLmfhbOFy6Ss+Aagz0Y1FoW4a7Lmtw1ASAXqjN5Mb6JvRhUkYlQlVmbuyYA5ER1Jg8G/5O7wRWZCAP71qYyA0BOVGfy4KHc7MHgIOONaX3CDAC5MbNZ+p49d31B3ga3lkVoL9uKNjMAcuS5M2lzfUGORrWWRajKbEVlBoAcqc6kzfUFuRpVkYlQldmSAXoA5Ep1Jl0fvrP1GUB/oysyEaoyW7r5WcTbf7j1WQDAcKoz6Xr73a3PAIYZXZGJUJXZyul0/vj4UcT1m/paAciT6kx6dH2Qi0kVmQhVma3d3J4rM/paAciR6kx6XtyqzJCPSUHGG08a3v7DiB9/sPVZAMBwnjuTHs+YIReTWssizqnd03vXVbSWVT1+FPHed9Y9FwCYy839BbTrijSYlpmUTW4ti3AHJSVFqxkA5Eh1Ji2mZSZ1kysyEaoya2uqyJS99x13UQDIm+uLNKjMkKLT6XSaJcjc3J5TO+voE2QitJoBkD/XGGnwjBlSM0trWcT9NMDKwMkxqxkAuXv86HwRbYKhbZnJjBTNUpEpeK7MOvpWZMquryJ+8Ob85wIAa1Gd2ZZnzJCS2SoyBVWZdD17biIAAPKmOrMtz5ghNbNWZCJUZdYwpiJTpjoDQO5UZ7ajMkMKZq/IRKjK5KCozhg7A0CuVGe2ozJDKmavyESoyixtakWmTHUGgNypzmzDtMxsabbpl6u8oSxrziBT8NwZAHLnuTPrE2bYymJBJsKbyZKWCDIRnjsDQP7cTF2fMMMWFg0y3kiWs1SQKWg3AyB3bqiuS5hhbYsGmYjzoPJnz5fa+3EtHWQi7h9y+qY3JQDy5abquoQZ1rR4kIkw8H8JawSZguoMALlTnVmPMMNaVgkyqjLzWzPIFEwGAEDOVGfWI8ywhlWCTIQ7IXPbIshEaDcD9u+nv4j487+4XPYrvxzxxuvbnA/zc02yPA/MZA2rBRl3Qea1VZApCDTAnhTh5b/+3/b1vv2liLe/uM45sSzXJcsTZljaakEmQovZnLYOMoUnj87jZwQaIFf/5r+dg8wQP/qWCs1euDZZljDDklYNMhHKuXNJJcgUp/FYoAEy896fdVdg2ggz+3Fzew4zrk+WIcywlNWDjFLuPFILMgWBBkjdT39xDjFDqzB1/stvT98H6VCdWY4wwxJWDzIR3ijmkGqQKQg0QIrGtJG1eeP1c2WG/VCdWY4ww9w2CTIRWszmkEKY6TqFH3gGDZCAqW1kbUwAsE86SJYhzDCnzYKMN4jpcggyEefz/MGbEd8XaICVzdlG1kRVZt/ceJ2fMMNcNgsyEVrMpsopyBQEGmANawSYMmNl9s3N1/kJM8xh0yAT4U7HFDkGmUIxhuYbn539lIADWzvAFLSXHYMbsPMSZphq8yATEfGRH2559HzlHGTKi76vSgNMtFWAKQgyx2EygHkJM0yRRJBRsh1nL0GmeP379xUaVRqgr60DTEGQOR7VmfkIM4yVRJCJ8IYwRq5BprpN+fVTnIPM72k7A1r89BcRf/4Xy81ENpQgc0yqM/MRZhgjmSATYbzMGFuHmTkrMg/2d4r4vd88/wOISKcCU2Ww/7HpLJmHMMNQSQUZbwTD5RBkIlrCSttrpS++8dlzoFGlgWMqwktqAaYgyBDhhuwcnjyKuL7yQG36SSrIRAgzQ+UeZFrbzmq2KcbQfE+VBg5hyQdZzkVbGWWuY+bx/lNhhm7JBZkI42WGOFqQKW/zjc9GfO83In5NlQZ2JdX2sSaqMdRxLTOdMEOXJINMhPJsX0cOMuVl3/vNc6D5tc/0PCEgObkFmIiIH30r4o3Xtz4LUmUygOmEGdokG2QihJk+9hRkmkJM0zanytfFsn95X6X5+md6nhywqRzax+poKaMv7WbTCDM0STrI+MXvdoQg07V+27J/8RvnKo1QA2lJbfrkoVRiGEO72XjXV+d/UJZ0kIkQZvrYMsxMfY7MnEGmq2rz3W+eA41QA9vIPbxEnMPL218UYhhPu9l4pmemKvkgEyHMdMkpyIyZenmuIFN+7bvfjPj6pyO+9pnWUwcm2kN4KWglY06qM+MIM5RlEWQijJdpk1OQqW4zJMgMbSurW1b32ne/eQ40X/t03dkDQ+0pvEScqy8/+tbWZ8Feub4ZTpihkE2QifDL3iSnIDOlIjO2GnOxrOW1iIh//uvnF3/3bwQwUK6D9tsYC8MatJsNJ8wQkVmQiRBm6uQaZPpMvdw7oLQsq7aVdZ5HaZ3f/fVzpearqjVQq5guOacpk/tQhWEL2s2GM6PZsWUXZCKEmardBZme1Zjy8rFtZXX/d037/NqnX4UawYYj22t4KajCsDXXOcMIM8eVZZCJiPjID7c+g3TsIcjMPT5mTFtZ3TptX/+z+/azf/rXA3btvT87f9xb21iVwfykRLvZMKZnPqZsg4yZzF7Z+lkyEc2BZspA/76zldUtWyPIVL8uAs0/EWzI3FGCS8GUyqRMu1l/xs0cT7ZBJkKYKUshzETUB5pBFZmeLWSjli0cZMpff/VTEb963372j/9aQNKKWcb23C7WRBWGHKjO9Pfk0bkyo9XsGLIOMhHCTFmKYabPjGVdbWV1646airllH13rTP06ThG/+qnzv4iIp08eHhvWcuTgUlCFIUcCTX/GzRxD9kEmQpip2jrQzBFklmora9pH0znNGWSKD+V1vvKp87+IiO88fng+MAfB5ZLB/OROu1k/wsz+7SLIRAgzdbYKNH2CTE5tZXXL2r6uPcap3zanU8TvPD5//eVPRvzVTwYMVoxxEVwuaSNjbwSabsbN7NtugkyEMNNk7UCzdJAZNRXzBm1lL5e1rNc3GP2j+2rNlz8Z8eVPPDx3jkto6aaNjD3TbtZNmNmvXQWZCGGmzVqBZkiQqWsrK386aixM9RgJtZVV1xtS4Xnwf3aK+IffeLXsS584/2OfisASIbT0JcBwJK5/umk125/dBZkIv8xtlg4z1d2PCTJbtpWV18shyFysV9nvb3/91etf/ETEFz8eZKAcWI4y/fEStJFxVNrN2gkz+7LLIBMhzPSxRKgZUo25WD4g8PRZtlZbWa91BoST3iGnbp8N29Z9/ltfe3VuX/hYxBeEnNWUg0qE6srcBBg4e/td7WZNtJrtx26DTMEvcrc5A82QIFNXjSl/OkdbWd3xlmwrq102sALTa9269aoVmo59Nv0f/f2v1h/r730laFHMDFZdJqSsQxsZPGT8TDvVmfztPshECDN9zRFouoJMU7hZuq2s6Ry61tkiyPQ65sSKTDXIlI9dXacuIJWX/Z2vXO6j2PZvfTl2oVpBKWj7SofplKGdLpVm11fnf+TpEEEmQpgZYkqgSTXI9KnG1K03OdjMVYGJy/DQVJGp29fSQSZqltXtq6p6/Ddej/hc+WK04+dwwo/pS8JI3rSRwTDGz9R78ugcZlRn8nOYIBMhzAwxNsz0DRgXy3sGnq3byvqss3WQqVu3q82s7Vh1lZ6hQaZPiBn8evvL7Nwbr5+rMMA4rofqaTXLz6GCTIRf3j7mqMg0VV5q79D3DDxDl/VpK6s7p6Xaypq2HXKcsUHmwbrV825ZZ+6KjBDDWMbBwHyMn6lnIoC8HC7IRAgzTaYEmJf7qNlXV7hZq62seg5N+5j69cVxJgaZxmMMDDJtoabt2G0VmZfr1yxrqsgIMYwhwMByjJ+ppzqTh0MGmQhhpjBHeHm5r4b9tgaZhnCzVpCZ0jbW9XV5Yd/g0nfdqHttpiDTtyLz8nxmCjJCDFUCDKzH+JmHTASQvsMGmYjj3oWYM7xc7Ldm/12hoy7IzNFWVne8PtWYtu0GB5kJ++ms+tStu2CQufi6ej41oaVuPdUY+hJgYDsCzSUTAaTt0EEm4lhhZqkA83L/NcfpG2Sa7to3Xsh3rdcRcprOac5gMybI9F23WpHp2lfbMar771uRqZ5L23pCDH2ZShnSINBcUp1J0+GDTMS+B7wtHV4ujlVzzNZwMyDwjG0razqHrnV6B4qWdRYLMnXbNQSRuv2OCTIXX9ecT+12DfutEmKIMJUypEor/iVjZ9IiyJTs5Zd1zfDy8pg1x69bdrG8Z+DpHYzKx24KFz3Pc2iwqV02YF9DQk5XkKmuv1RF5uXxWoJM3TZlQgwCDKRvzzd8x9Bulg5BpiLnUuoWAeblsWvOoSvczB1kmi7Mq6+1ndPYIFMb2gaEkzmDzBIVmbpQUj6ftvAixFBHgIH8CDSXtJttT5CpkdO4mS3Dy8tzKH/edmFfWV69IO/avveyjpDTtI8pbWRdQaZpvTEhp3a/LUGk6RyqQabueFNby6Jmm+qx6yTwY81CBBjIn0BzSbvZdgSZBin/kqYQXspqL4zLr9ct7wgbfffZFmSazqHrWF1f91pnYEgaG2RerjtDkGnaZkhF5mK7hu+j+nmdxH7EmYEAA/uTcxfL3DxIcxuCTIfUxs2kGmIihgWRVNrK6tbr+3XrsSYEmc7j1q27cJC5+Lq6r4FBRog5FgEG9k+geUW72boEmR5SajXLIch0hZvyF323772sI+QM2e+UYLNFkOna15TWslNlvaFBRog5ljdef/UsGOA4BJozkwGsR5DpKYVWs9RCTETDRXH59brlHevOEWSazqFpH3NUaKohZui2vQNTQ5B5sKzl84vzbTn+3BWZtp/hBH+8GciDLIEIgaYg0CxPkBloq1/OFENMRP8gc3H6E4LM1m1lvdYZuO2QkNNY6akGhgHH6dp+akXmYlnDz3GiP970JMAAdQSaM4FmOYLMCGu3mqUeYiJ6BIyaDcdsP2eQ6ROYmr5uPVbPbYeGqFNp4dQgU/1/6Qoy5e2agkxUXu8bZBL98aYHAQboQ6A5E2jmJ8hMsMZEAKmGmIj2i/rysovlDeGmT8Wjc1nHOTTtY+4KTVeQGfJ1W1vZxbptQaTP9zBDkBlTkUn4x5sWBvADYwg0ZwLNfASZiZaszuQWYpqWX3wbA9ad2lZWfb1rH32OnWOQadpXW5ApbzOlIvNgmSCTNQEGmINAcybQTCfIzGTu6kwuISaiO0DUBZkxQWirtrKh60wJMp3HqXm9bpu+oSZ6bDO1texi/aafC5ImwABLEGjOBJrxBJkZzVmdySXIzFmNKS8fuqxr/abzWqJCs3aQKT4uGWTqgsrL8xgRZBL+8eae8S/AWgSaM4FmOEFmAVOrM7mEmIj+gaP6xZQgUxswegSZqaGlbbux1ZjqsiFBpi4cdFVnGr+vjiBT3v+QIPNgWWk5aVJ9AbYi0LziwZr9CDILGVudySnERLRfmD/YpuFu/NiAcbGsR5Cp28fU6svUIFPdV58g8+C1EUFmakXm4vOWINO2L9LhAZZASgSaVwSaduvEO2gAAAhVSURBVILMwob8MqYcYiL6BZDy8roQ07Run31sXZHps82UtrJexxoQZPq0sJXPvy3IlLd7sG9BJlvf/lLEr/yy9jEgTQLNK9rO6gkyK7i5Pf8itrWb5RZiIrrDw5xBpvNYMwWZqRWaOYNMW1vZxbod4WWOIFMXVF4ep0eQKZ9r4j/qu6f6AuSmz3XUkVxfnYONUCPIrKqp3SzHEBPRUZmobjcgyAxd1hWG+pxvn5DSuc6EbacGmbb9tYWaXttUzmlokLnYVpDZjMH7QO4EmktFmDly65kgs4FyqTT1EBNRf+HZJzxUL8Db1i2/NkeQqft/XTvIFK8N3VfTa3MEmeK1piBT+3lNkLnYd0PQqV1fkFmdwfvAHmk7u3TUUCPIbOTmNuLZB+ePKWu66OzbElb9YkiQ6dpv6kFmSltZ7fkuFGTq1quGj/J2gkz6VF+AoxBoHjpSqBFkNpZyoBkbYi6WN4SVPvvpEzia9tMnyAwKKX3W2SDIDGlNa6oO1b02NMhUlzW1owkyyzH2BTgybWf19h5qBJlEpBZo+oSY6npd1Zim9cvLRy07cJCprrdUa1ljyKmcV93r1SBz8T0xifACcOnm9hxmVGkeKkLNniYKEGQSk0KgabvI7GoHe7B90/KGbaYEmaaQ1LWPtjA2JNjsrbWsKSh1BZnqunVB5uL7YjDTJgN003bWbg/BRpBJ1I8/2OaXb0yIqb7WJ8hMaSt7sP1MQWbIOrXH2iDI9NlHr++3LqDUHEOQ2Y7wAjDOs+evKjU0KweaXFrRBJnErRlohoSY6vpztJU17WdokOnTVta1XS5Bpvg4NMj0qci8/HyhIHPxvVFL6xjAfLSdjVOEmhQrN4JMJpYONF0XlG1Bpk81pvrlXEGmaz9D9ivINHw+Y5Apn0fl2+Ke8AKwPFWaacoVmy2rN4JMZpYaQ9N2Mdm3GvNgP03LG7bpu6y8XJCpDyhdQebivGvWawsy5c/L59b2uqpMO+EFYDvG0syjrmKzdMgRZDI1Z6DpupAcFWRaLlb7hI9ewaFjm4vjLxRkLo61QZDps4+tg8yDZR0/T0chvACkxRTOy+tqTxvavibIZG5qoFkkxNTseOkg0/R603pDK0K5BJmXy2v20RVk6tartq91BZmudZuCTPV72Ktvf+n8UXgBSJvWszRcX7WHG0FmR4aOo5kaYqrrzBVk+i7r83rT8eau0JQXrhlkio999lH3efRcb84gUz7exTk8XLQLZhsDyJcJAtLw5P6hntVAI8js0I8/OP/StVVp+lw0jq7GVBb0DT9Dg0yfyk7TekOCTK+wMyD0LBFkiuV9g8zFubes1xSWHuxvYJCpHr/yLWataBkTXgD2RZVme+8/vQwzgsyONbWdzRFiquucWlbsE376tno9WN4SNvrse0iQaT3HjYNMn32sHWSq6+45yBjvAnAcqjTbKocZQeYgym1nOQeZpgvhutf7rDckyLSts3WQKZYvHWQa99cRdOqCTPUcKt9m8ox3AUCo2caH75w/CjIHc3MbcfOziB+3/ML1vbjsE2T6hp81gkxbIKlbNibIDNnfHEFmyD6WrsiUt6lbty7IVM+j8q0mRXABoI1Qs57rq/M/QebAbm7PlZpy69nkEFNZ0BVWqq/1DRt9Xh+7765QULtsoyBTfBRk5qddDICxilBjTM1yPnxHkOFeEWj++GcPXxsUZCor9wkyfasxD5bPGGSmrtMUMtq2P2KQqR63evyLZQ8XLcogfQCWYqKA+V1fRfyrv3k6/dLWJ8L2fvBmRLx5/vz3Pzi3n83xsM0U1V00D3EXzRfZxWt3d9OPM9c5LXbMlu+x7nza/m9ql9XsY06CCwBrKT/hXqiZl4oMjX7/g3OVpqn97MGFZstrc1Zk+uzrwTY9jtenIlO7bIEKzNwVmaZ1q+v1rchcfN5RkWk7dvUcLpY9XDRaMcZFcAEgFULNeCoydPr+m68+L0JNXftZl9bw07F8zDHali2p8Xtb+Dz6VC/6nkO5OjK2stR1PktXZYpqS4QxLgCkq1ypMVnAOCoyDFYEmj/4oPLCgKrLlOVdVZy2/QwZv9K2zsV6Ayo6S1RkmrabWpF5uU1XxaWrolPZrnrczmUPF11QbQFgb4pAI9jUKyoyggyT/cEfXX6MmCmwNK2beJBZe7B/dXnbPruCTN16fdrF4rROkDG2BYAjEmwuCTIsoqjW/KTUhrZ1kOk65lJBpu17yi3IFK83hpOagNMVZKrnUV1WVFreEFoA4MLRg40gwyp+8rOIP/75+fN/+0cDA0vduj1CUZ/99wkZdctSDjJ99rl0kGlb9+L7KfncRyM+dx9UivACAPRXBJqjTB7gOTJs5t/99/PHn/z8HHSGBJny50sHmb5hpyvIzNFqNqQiU3ydWkXmc6+fQ0vE+XNVFgBYxp4fynl9df4nyJCEn/w84k/u29D+5OfnryP6V2TqQszFNgOX5RZkhuxzTJApL+sKMn/5oxGf/9irff/tLwcAsLFyoMk93Hz4zvmjIEPS/v3/ePj5lCDTte3SQWZIeEppjEx52ekU8Xe/cv/6KeLzHz2HFwAgT+VxNqmPuXn/acTjR+fPBRmy9B/+56vP//TnEX/6/+rXWyXIjKi29FlnqyDzhY+f/5UP+/mPRfyVUpUFANi/1AJOOcRECDLs0H8shZw4nYPO/7kPOmODTOt2CQSZ6n7r9vFbX6+c5yniH3w1AAAGqQs1Swad66uIJ48uQ0yEIMOB/af/df9JTRAp/Of/XXptw4rMlz95/ldWDThf+njElz4RAABJqBuLM2R8TjGov4kgAzN798X541c+FfGVT7avCwDAOKdT0yhpAACAhP1/XqCBmWFADyUAAAAASUVORK5CYII=\"/>\n    </g>\n  </g>\n  <path class=\"cls-3\" d=\"M86.97,88.33c6.14,0,7.75-7.66,8.03-13.69.05-1.16-.84-2.15-2.01-2.2-.01,0-.02,0-.03,0-16.8-.53-28.45-7.18-40.1-12.67,12.84,11.02,18.35,28.57,34.11,28.57Z\"/>\n</svg>",
    "palette": [
      "#1677FF",
      "#0C6BFC",
      "#0562FA",
      "#015DF8"
    ]
  },
  {
    "id": "android",
    "slug": "android",
    "name": "Android",
    "enName": "Android",
    "svgFile": "android.svg",
    "category": "os",
    "categoryName": "操作系统与生态",
    "brandColor": "#3DDC84",
    "description": "Android（Android）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Android",
      "Android",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "操作系统与生态",
      "android"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#6AB344;}\n</style>\n<g id=\"android\">\n\t<path class=\"st0\" d=\"M17.5,34.2c-1.6,0-2.9,0.5-3.9,1.6s-1.6,2.4-1.6,3.9v23.3c0,1.6,0.5,2.9,1.6,3.9c1.1,1.1,2.4,1.6,3.9,1.6\n\t\tc1.5,0,2.9-0.5,3.9-1.6c1.1-1.1,1.6-2.4,1.6-3.9V39.7c0-1.5-0.5-2.8-1.6-3.9S19,34.2,17.5,34.2z\"/>\n\t<path class=\"st0\" d=\"M62.3,13.3l3.8-7.1c0.3-0.5,0.2-0.8-0.3-1.1C65.4,4.9,65,5,64.8,5.4l-3.9,7.1c-3.4-1.5-7.1-2.3-10.9-2.3\n\t\tc-3.8,0-7.4,0.8-10.9,2.3l-3.9-7.1C35,5,34.6,4.9,34.2,5.1c-0.4,0.3-0.5,0.6-0.3,1.1l3.8,7.1c-3.9,2-7,4.8-9.3,8.3\n\t\tC26.1,25.1,25,29,25,33.2h50c0-4.2-1.2-8.1-3.5-11.7C69.2,18,66.1,15.3,62.3,13.3z M40.1,23.6c-0.4,0.4-0.9,0.6-1.5,0.6\n\t\tc-0.6,0-1.1-0.2-1.5-0.6c-0.4-0.4-0.6-0.9-0.6-1.5c0-0.6,0.2-1.1,0.6-1.5c0.4-0.4,0.9-0.6,1.5-0.6s1.1,0.2,1.5,0.6\n\t\tc0.4,0.4,0.6,0.9,0.6,1.5C40.7,22.7,40.5,23.2,40.1,23.6z M62.9,23.6c-0.4,0.4-0.9,0.6-1.5,0.6c-0.6,0-1.1-0.2-1.5-0.6\n\t\tc-0.4-0.4-0.6-0.9-0.6-1.5c0-0.6,0.2-1.1,0.6-1.5c0.4-0.4,0.9-0.6,1.5-0.6c0.6,0,1.1,0.2,1.5,0.6c0.4,0.4,0.6,0.9,0.6,1.5\n\t\tC63.5,22.7,63.3,23.2,62.9,23.6z\"/>\n\t<path class=\"st0\" d=\"M25.2,71.2c0,1.7,0.6,3.1,1.7,4.2c1.2,1.2,2.6,1.7,4.2,1.7h4l0.1,12.3c0,1.6,0.5,2.9,1.6,3.9\n\t\tc1.1,1.1,2.4,1.6,3.9,1.6c1.5,0,2.9-0.5,3.9-1.6c1.1-1.1,1.6-2.4,1.6-3.9V77.2h7.5v12.3c0,1.6,0.5,2.9,1.6,3.9\n\t\tc1.1,1.1,2.4,1.6,3.9,1.6c1.5,0,2.9-0.5,3.9-1.6c1.1-1.1,1.6-2.4,1.6-3.9V77.2h4.1c1.6,0,3-0.6,4.2-1.7c1.2-1.2,1.7-2.6,1.7-4.2\n\t\tv-36H25.2V71.2z\"/>\n\t<path class=\"st0\" d=\"M82.5,34.2c-1.5,0-2.8,0.5-3.9,1.6c-1.1,1.1-1.6,2.4-1.6,3.9v23.3c0,1.6,0.5,2.9,1.6,3.9s2.4,1.6,3.9,1.6\n\t\tc1.5,0,2.9-0.5,3.9-1.6s1.6-2.4,1.6-3.9V39.7c0-1.5-0.5-2.9-1.6-3.9C85.4,34.7,84.1,34.2,82.5,34.2z\"/>\n</g>\n</svg>",
    "palette": [
      "#3DDC84",
      "#6AB344"
    ]
  },
  {
    "id": "appwrite",
    "slug": "appwrite",
    "name": "Appwrite",
    "enName": "Appwrite",
    "svgFile": "appwrite.svg",
    "category": "dev",
    "categoryName": "编程语言与开发",
    "brandColor": "#FD366E",
    "description": "Appwrite（Appwrite）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Appwrite",
      "Appwrite",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "编程语言与开发",
      "appwrite"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #fd366e;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-1\" d=\"M95,69.84v19.84h-50.41c-20.87,0-38.18-16.17-39.59-37v-5.36c.18-2.76.65-5.49,1.4-8.14C11.11,22.52,26.42,10.32,44.59,10.32s33.48,12.2,38.19,28.86h-21.56c-3.66-5.63-9.92-9.02-16.63-9.02-6.71,0-12.97,3.39-16.63,9.02-2.11,3.21-3.22,6.98-3.21,10.82,0,5.46,2.24,10.69,6.22,14.43,3.68,3.48,8.55,5.42,13.61,5.41h50.41ZM95,44.59v19.84h-36.8c3.98-3.74,6.23-8.97,6.23-14.43,0-1.88-.26-3.69-.75-5.41h31.32Z\"/>\n</svg>",
    "palette": [
      "#FD366E"
    ],
    "darkSvgFile": "appwrite_on_dark.svg",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #ccc;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-1\" d=\"M95,69.84v19.84h-50.41c-20.87,0-38.18-16.17-39.59-37v-5.36c.18-2.76.65-5.49,1.4-8.14C11.11,22.52,26.42,10.32,44.59,10.32s33.48,12.2,38.19,28.86h-21.56c-3.66-5.63-9.92-9.02-16.63-9.02-6.71,0-12.97,3.39-16.63,9.02-2.11,3.21-3.22,6.98-3.21,10.82,0,5.46,2.24,10.69,6.22,14.43,3.68,3.48,8.55,5.42,13.61,5.41h50.41ZM95,44.59v19.84h-36.8c3.98-3.74,6.23-8.97,6.23-14.43,0-1.88-.26-3.69-.75-5.41h31.32Z\"/>\n</svg>"
  },
  {
    "id": "appwrite_on_dark",
    "slug": "appwrite_on_dark",
    "name": "Appwrite（暗色模式）",
    "enName": "Appwrite_on_dark",
    "svgFile": "appwrite_on_dark.svg",
    "darkSvgFile": "appwrite_on_dark.svg",
    "category": "dev",
    "categoryName": "编程语言与开发",
    "brandColor": "#CCCCCC",
    "description": "Appwrite（暗色模式）（Appwrite_on_dark）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Appwrite（暗色模式）",
      "Appwrite_on_dark",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "编程语言与开发",
      "appwrite_on_dark"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #ccc;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-1\" d=\"M95,69.84v19.84h-50.41c-20.87,0-38.18-16.17-39.59-37v-5.36c.18-2.76.65-5.49,1.4-8.14C11.11,22.52,26.42,10.32,44.59,10.32s33.48,12.2,38.19,28.86h-21.56c-3.66-5.63-9.92-9.02-16.63-9.02-6.71,0-12.97,3.39-16.63,9.02-2.11,3.21-3.22,6.98-3.21,10.82,0,5.46,2.24,10.69,6.22,14.43,3.68,3.48,8.55,5.42,13.61,5.41h50.41ZM95,44.59v19.84h-36.8c3.98-3.74,6.23-8.97,6.23-14.43,0-1.88-.26-3.69-.75-5.41h31.32Z\"/>\n</svg>",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #ccc;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-1\" d=\"M95,69.84v19.84h-50.41c-20.87,0-38.18-16.17-39.59-37v-5.36c.18-2.76.65-5.49,1.4-8.14C11.11,22.52,26.42,10.32,44.59,10.32s33.48,12.2,38.19,28.86h-21.56c-3.66-5.63-9.92-9.02-16.63-9.02-6.71,0-12.97,3.39-16.63,9.02-2.11,3.21-3.22,6.98-3.21,10.82,0,5.46,2.24,10.69,6.22,14.43,3.68,3.48,8.55,5.42,13.61,5.41h50.41ZM95,44.59v19.84h-36.8c3.98-3.74,6.23-8.97,6.23-14.43,0-1.88-.26-3.69-.75-5.41h31.32Z\"/>\n</svg>",
    "palette": [
      "#CCCCCC"
    ]
  },
  {
    "id": "archerydms",
    "slug": "archerydms",
    "name": "Archery DMS",
    "enName": "Archery DMS",
    "svgFile": "archerydms.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#3B82F6",
    "description": "Archery DMS（Archery DMS）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Archery DMS",
      "Archery DMS",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "archerydms"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .c {\n        fill: rgba(51, 51, 51, .5);\n      }\n\n      .c, .d, .e {\n        stroke-width: 0px;\n      }\n\n      .d {\n        fill: #333;\n      }\n\n      .e {\n        fill: rgba(51, 51, 51, .25);\n      }\n    </style>\n  </defs>\n  <path class=\"d\" d=\"M5,20.24v46.46l46.46,23.23L5,20.24Z\"/>\n  <path class=\"c\" d=\"M25.32,10.08l46.46,69.68-20.32,10.16L5,20.24s20.32-10.16,20.32-10.16Z\"/>\n  <path class=\"d\" d=\"M74.68,20.24l-29.5,19.65,23.67,35.51,5.83,2.91V20.24Z\"/>\n  <path class=\"e\" d=\"M74.68,20.24v58.07l20.32-10.16V10.08s-20.32,10.16-20.32,10.16Z\"/>\n</svg>",
    "palette": [
      "#3B82F6"
    ],
    "darkSvgFile": "archerydms_on_dark.svg",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .c {\n        fill: rgba(153, 153, 153, .25);\n      }\n\n      .c, .d, .e {\n        stroke-width: 0px;\n      }\n\n      .d {\n        fill: #999;\n      }\n\n      .e {\n        fill: rgba(153, 153, 153, .5);\n      }\n    </style>\n  </defs>\n  <path class=\"d\" d=\"M5,20.24v46.46l46.46,23.23L5,20.24Z\"/>\n  <path class=\"e\" d=\"M25.32,10.08l46.46,69.68-20.32,10.16L5,20.24s20.32-10.16,20.32-10.16Z\"/>\n  <path class=\"d\" d=\"M74.68,20.24l-29.5,19.65,23.67,35.51,5.83,2.91V20.24Z\"/>\n  <path class=\"c\" d=\"M74.68,20.24v58.07l20.32-10.16V10.08s-20.32,10.16-20.32,10.16Z\"/>\n</svg>"
  },
  {
    "id": "archerydms_on_dark",
    "slug": "archerydms_on_dark",
    "name": "Archery DMS（暗色模式）",
    "enName": "Archerydms_on_dark",
    "svgFile": "archerydms_on_dark.svg",
    "darkSvgFile": "archerydms_on_dark.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#999999",
    "description": "Archery DMS（暗色模式）（Archerydms_on_dark）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Archery DMS（暗色模式）",
      "Archerydms_on_dark",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "archerydms_on_dark"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .c {\n        fill: rgba(153, 153, 153, .25);\n      }\n\n      .c, .d, .e {\n        stroke-width: 0px;\n      }\n\n      .d {\n        fill: #999;\n      }\n\n      .e {\n        fill: rgba(153, 153, 153, .5);\n      }\n    </style>\n  </defs>\n  <path class=\"d\" d=\"M5,20.24v46.46l46.46,23.23L5,20.24Z\"/>\n  <path class=\"e\" d=\"M25.32,10.08l46.46,69.68-20.32,10.16L5,20.24s20.32-10.16,20.32-10.16Z\"/>\n  <path class=\"d\" d=\"M74.68,20.24l-29.5,19.65,23.67,35.51,5.83,2.91V20.24Z\"/>\n  <path class=\"c\" d=\"M74.68,20.24v58.07l20.32-10.16V10.08s-20.32,10.16-20.32,10.16Z\"/>\n</svg>",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .c {\n        fill: rgba(153, 153, 153, .25);\n      }\n\n      .c, .d, .e {\n        stroke-width: 0px;\n      }\n\n      .d {\n        fill: #999;\n      }\n\n      .e {\n        fill: rgba(153, 153, 153, .5);\n      }\n    </style>\n  </defs>\n  <path class=\"d\" d=\"M5,20.24v46.46l46.46,23.23L5,20.24Z\"/>\n  <path class=\"e\" d=\"M25.32,10.08l46.46,69.68-20.32,10.16L5,20.24s20.32-10.16,20.32-10.16Z\"/>\n  <path class=\"d\" d=\"M74.68,20.24l-29.5,19.65,23.67,35.51,5.83,2.91V20.24Z\"/>\n  <path class=\"c\" d=\"M74.68,20.24v58.07l20.32-10.16V10.08s-20.32,10.16-20.32,10.16Z\"/>\n</svg>",
    "palette": [
      "#999999"
    ]
  },
  {
    "id": "baidufanyi",
    "slug": "baidufanyi",
    "name": "百度翻译",
    "enName": "Baidufanyi",
    "svgFile": "baidufanyi.svg",
    "category": "ai",
    "categoryName": "人工智能与大模型",
    "brandColor": "#018CFF",
    "description": "百度翻译（Baidufanyi）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "百度翻译",
      "Baidufanyi",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "人工智能与大模型",
      "baidufanyi"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:url(#SVGID_1_);}\n\t.st1{fill:url(#SVGID_2_);}\n\t.st2{fill:#FFFFFF;}\n</style>\n<g id=\"baidufanyi\">\n\t<linearGradient id=\"SVGID_1_\" gradientUnits=\"userSpaceOnUse\" x1=\"68.1403\" y1=\"88.403\" x2=\"89.7221\" y2=\"51.0223\">\n\t\t<stop  offset=\"0\" style=\"stop-color:#FF9CAB\"/>\n\t\t<stop  offset=\"0.3971\" style=\"stop-color:#FF6A8A\"/>\n\t\t<stop  offset=\"0.5746\" style=\"stop-color:#FF527A\"/>\n\t</linearGradient>\n\t<path class=\"st0\" d=\"M95,64.2c0-4.7-1.3-9-4.1-12.5C88.7,67,77.6,79.1,56,81.4c3.7,2,8.6,3.1,14.6,3.1c0.5,0,1,0,1.4,0l6,5.1\n\t\tc1,0.8,2.5,0.4,2.8-0.9l1.8-6.3C91.1,79.2,95,72.3,95,64.2z\"/>\n\t<linearGradient id=\"SVGID_2_\" gradientUnits=\"userSpaceOnUse\" x1=\"64.8493\" y1=\"76.5778\" x2=\"27.478\" y2=\"11.8488\">\n\t\t<stop  offset=\"0\" style=\"stop-color:#35DBFF\"/>\n\t\t<stop  offset=\"0.2741\" style=\"stop-color:#2ACAFF\"/>\n\t\t<stop  offset=\"0.8174\" style=\"stop-color:#0C9DFF\"/>\n\t\t<stop  offset=\"1\" style=\"stop-color:#018CFF\"/>\n\t</linearGradient>\n\t<path class=\"st1\" d=\"M46.2,9.9C17.7,9.9,5,25.3,5,44.2C5,57.7,11.5,69.4,25.5,75L29,87.2c0.4,1.5,2.3,2.1,3.5,1.1L44,78.4\n\t\tc0.7,0,1.4,0,2.1,0c28.4,0,41.2-15.3,41.2-34.3S74.6,9.9,46.2,9.9z\"/>\n\t<polygon class=\"st2\" points=\"22.4,37.7 22.4,41.3 28.5,41.3 28.5,58.5 33.2,58.5 33.2,41.3 33.2,40.7 33.2,37.7 \t\"/>\n\t<polygon class=\"st2\" points=\"65.4,54.9 54.8,54.9 54.8,50.1 64.1,50.1 64.1,46.6 54.8,46.6 54.8,43.5 50.2,43.5 50.2,46.6 \n\t\t40.9,46.6 40.9,50.1 50.2,50.1 50.2,54.9 39.6,54.9 39.6,58.5 50.2,58.5 50.2,65.2 54.8,65.2 54.8,58.5 65.4,58.5 \t\"/>\n\t<circle class=\"st2\" cx=\"31\" cy=\"27.8\" r=\"3.4\"/>\n\t<path class=\"st2\" d=\"M66.8,37.7h-7.7L55.4,34l6.1-6.1v-3.5H42.4v3.6h13.1l-9.7,9.7h-7.7v3.6h7.9c0,0,1.5,0,3-1.1\n\t\tc1.6-1.2,3.5-3.3,3.5-3.3s1.9,2.1,3.5,3.4c1.1,1,3.6,1,3.6,1h7.3V37.7z\"/>\n</g>\n</svg>",
    "palette": [
      "#018CFF",
      "#FF9CAB",
      "#FF6A8A",
      "#FF527A"
    ]
  },
  {
    "id": "baidupan",
    "slug": "baidupan",
    "name": "百度网盘",
    "enName": "Baidupan",
    "svgFile": "baidupan.svg",
    "category": "ai",
    "categoryName": "人工智能与大模型",
    "brandColor": "#06A7FF",
    "description": "百度网盘（Baidupan）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "百度网盘",
      "Baidupan",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "人工智能与大模型",
      "baidupan"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#3B8CFF;}\n</style>\n<g id=\"baidupan\">\n\t<path class=\"st0\" d=\"M88.6,46.1c-4.6-4.6-10.8-6.7-16.8-6.3c0.4-6-1.7-12.2-6.3-16.8c-8.5-8.5-22.4-8.5-30.9,0\n\t\tc-4.6,4.6-6.7,10.8-6.3,16.8c-6-0.4-12.2,1.7-16.8,6.3c-8.5,8.5-8.5,22.4,0,30.9s22.4,8.5,30.9,0l14.3-14.3l1.1-1.1l7.7-7.7\n\t\tc4.3-4.3,11.2-4.3,15.4,0s4.3,11.2,0,15.4c-4.3,4.3-11.2,4.3-15.4,0c-2.1-2.1-5.6-2.1-7.7,0s-2.1,5.6,0,7.7\n\t\tc8.5,8.5,22.4,8.5,30.9,0C97.1,68.5,97.1,54.7,88.6,46.1z M19.1,69.3c-4.3-4.3-4.3-11.2,0-15.4c4.3-4.3,11.2-4.3,15.4,0\n\t\ts4.3,11.2,0,15.4C30.3,73.6,23.4,73.6,19.1,69.3z M42.3,46.1C38,41.9,38,35,42.3,30.7c4.3-4.3,11.2-4.3,15.4,0s4.3,11.2,0,15.4\n\t\tC53.5,50.4,46.5,50.4,42.3,46.1z\"/>\n</g>\n</svg>",
    "palette": [
      "#06A7FF",
      "#3B8CFF"
    ]
  },
  {
    "id": "bilibili",
    "slug": "bilibili",
    "name": "哔哩哔哩",
    "enName": "Bilibili",
    "svgFile": "bilibili.svg",
    "category": "platform",
    "categoryName": "主流互联网平台",
    "brandColor": "#FB7299",
    "description": "哔哩哔哩（Bilibili）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "哔哩哔哩",
      "Bilibili",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "主流互联网平台",
      "bilibili"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#FB7299;}\n</style>\n<g id=\"bilibili\">\n\t<path class=\"st0\" d=\"M31,62.6c-0.3,1-0.9,1.7-1.8,2.3c-1.9,1.5-3.9,2.8-6.1,3.6c-1.6,0.5-3.2,0.9-4.9,1.2c-2.2,0.3-4.4,0.5-6.6,0.7\n\t\tc-0.5,0-0.9,0-1.4,0C10,70.4,10,70.2,10,70c-0.1-1-0.1-2-0.2-3c-0.1-1.3-0.2-2.6-0.4-3.9c-0.2-1.8-0.4-3.6-0.7-5.4\n\t\tc-0.2-1.9-0.5-3.8-0.7-5.7c-0.2-1.9-0.4-3.7-0.7-5.6c-0.3-2.1-0.6-4.2-0.9-6.3c-0.3-2.5-0.8-5-1.5-7.4c0-0.1,0.1-0.3,0.1-0.4\n\t\tc2.1-0.9,4.3-1.7,6.4-2.6c0.7-0.3,0.8-0.4,0.8,0.5c0,3.8,0,7.7,0.1,11.5c0,2,0.1,4,0.2,6c0.2,2.4,0.4,4.8,0.6,7.3\n\t\tc0,0.1,0.1,0.2,0.1,0.3c0.9,0,1.6-0.1,2.4-0.1c3.4-0.1,6.7,0.3,9.9,1.6c1.6,0.6,3.1,1.3,4.4,2.4C31.3,60.1,31.5,61.1,31,62.6\n\t\tL31,62.6z M16.7,59.3c0.3,2.4,0.6,4.7,1,7.2c2-1.5,3.9-3,5.9-4.4C23.3,61.7,18,59.6,16.7,59.3L16.7,59.3z M43.2,66\n\t\tc-1.1-0.1-2.2-0.2-3.4-0.3c-1-10.3-1.9-20.7-3.9-31.1c0.6-0.1,1.3-0.2,1.9-0.2c0.7-0.1,1.5-0.1,2.2-0.2c0.6-0.1,0.9,0.1,0.9,0.7\n\t\tc0.1,1.6,0.2,3.3,0.3,4.9c0.2,2.2,0.3,4.4,0.5,6.6c0.1,1.6,0.2,3.2,0.3,4.8c0.1,1.7,0.3,3.5,0.5,5.2c0.1,1.3,0.2,2.6,0.3,3.9\n\t\tc0.1,1.4,0.3,2.8,0.4,4.2c0,0.4,0.1,0.8,0.1,1.2C43.5,66,43.4,66,43.2,66L43.2,66z M33.8,67.6c-1.1-5.6-2.2-11.2-3.3-16.8\n\t\tc0.9-0.1,1.8-0.3,2.6-0.4c0.6-0.1,1.3-0.1,1.9-0.1c0.3,0,0.6,0.1,0.6,0.4c0.1,0.9,0.3,1.8,0.4,2.7c0.2,1.5,0.3,3,0.5,4.4\n\t\tc0.1,1.3,0.3,2.6,0.4,3.9c0.2,1.4,0.3,2.8,0.5,4.2c0.1,0.4,0.1,0.8,0.1,1.3C36.4,67.3,35.1,67.4,33.8,67.6L33.8,67.6z M50,68\n\t\tc-1.2,0-2.4,0-3.6,0c-0.1,0-0.3-0.2-0.3-0.3c-0.2-1.9-0.3-3.8-0.5-5.7c-0.2-1.8-0.3-3.5-0.5-5.3c-0.2-1.8-0.3-3.6-0.5-5.4\n\t\tc0-0.1,0-0.2-0.1-0.4c0.4,0,0.9-0.1,1.3-0.1c1.1,0,2.3,0,3.4,0.1c0.3,0,0.4,0.2,0.4,0.5c0,0.6,0.1,1.1,0.1,1.7c0,2.7,0,5.3,0,8\n\t\tc0,2.1,0.1,4.2,0.1,6.4C50,67.6,50,67.7,50,68L50,68z M33.1,48.3c-0.3-2.2-0.5-4.3-0.8-6.5c0.7,0,1.4,0,2.1,0\n\t\tc0.2,0,0.3,0.1,0.4,0.4c0.2,2,0.4,4,0.6,6C34.6,48.2,33.8,48.3,33.1,48.3L33.1,48.3z M49.7,48.5c0,0.1,0,0.2,0,0.4\n\t\tc-0.8,0-1.5-0.1-2.4-0.1c0-2.1,0-4.2,0-6.3c0.6,0,1.2,0,1.9,0c0.3,0,0.5,0.1,0.5,0.5C49.7,44.8,49.7,46.7,49.7,48.5L49.7,48.5z\n\t\t M32.1,48.4c-0.6,0.1-1.2,0.2-1.8,0.4c-0.4-2.1-0.8-4.2-1.1-6.3c0.7-0.1,1.4-0.2,2.1-0.3c0.3,0,0.2,0.2,0.3,0.4\n\t\tc0.1,0.7,0.1,1.4,0.2,2.1c0.1,1.1,0.2,2.2,0.4,3.3C32.2,48.1,32.1,48.3,32.1,48.4L32.1,48.4z M46.5,48.8c-0.6,0.1-1.2,0.1-1.8,0.2\n\t\tc-0.2-2.1-0.3-4.3-0.5-6.5c0.6,0,1.3,0,1.9,0c0.3,0,0.4,0.1,0.4,0.4c0,0.9,0,1.8,0,2.7C46.5,46.6,46.5,47.7,46.5,48.8L46.5,48.8z\"\n\t\t/>\n\t<path class=\"st0\" d=\"M76,62.6c-0.3,1-0.9,1.7-1.8,2.3c-1.9,1.5-3.9,2.8-6.1,3.6c-1.6,0.5-3.2,0.9-4.9,1.2c-2.2,0.3-4.4,0.5-6.6,0.7\n\t\tc-0.5,0-0.9,0-1.4,0C55,70.4,55,70.2,55,70c-0.1-1-0.1-2-0.2-3c-0.1-1.3-0.2-2.6-0.4-3.9c-0.2-1.8-0.4-3.6-0.7-5.4\n\t\tc-0.2-1.9-0.5-3.8-0.7-5.7c-0.2-1.9-0.4-3.7-0.7-5.6c-0.3-2.1-0.6-4.2-0.9-6.3c-0.3-2.5-0.8-5-1.5-7.4c0-0.1,0.1-0.3,0.1-0.4\n\t\tc2.1-0.9,4.3-1.7,6.4-2.6c0.7-0.3,0.8-0.4,0.8,0.5c0,3.8,0,7.7,0.1,11.5c0,2,0.1,4,0.2,6c0.2,2.4,0.4,4.8,0.6,7.3\n\t\tc0,0.1,0.1,0.2,0.1,0.3c0.9,0,1.6-0.1,2.4-0.1c3.4-0.1,6.7,0.3,9.9,1.6c1.6,0.6,3.1,1.3,4.4,2.4C76.3,60.1,76.5,61.1,76,62.6\n\t\tL76,62.6z M61.7,59.3c0.3,2.4,0.6,4.7,1,7.2c2-1.5,3.9-3,5.9-4.4C68.3,61.7,62.9,59.6,61.7,59.3L61.7,59.3z M88.2,66\n\t\tc-1.1-0.1-2.2-0.2-3.4-0.3c-1-10.3-1.9-20.7-3.9-31.1c0.6-0.1,1.3-0.2,1.9-0.2c0.7-0.1,1.5-0.1,2.2-0.2c0.6-0.1,0.9,0.1,0.9,0.7\n\t\tc0.1,1.6,0.2,3.3,0.3,4.9c0.2,2.2,0.3,4.4,0.5,6.6c0.1,1.6,0.2,3.2,0.3,4.8c0.1,1.7,0.3,3.5,0.5,5.2c0.1,1.3,0.2,2.6,0.3,3.9\n\t\tc0.1,1.4,0.3,2.8,0.4,4.2c0,0.4,0.1,0.8,0.1,1.2C88.5,66,88.4,66,88.2,66L88.2,66z M78.8,67.6c-1.1-5.6-2.2-11.2-3.3-16.8\n\t\tc0.9-0.1,1.8-0.3,2.6-0.4c0.6-0.1,1.3-0.1,1.9-0.1c0.3,0,0.6,0.1,0.6,0.4c0.1,0.9,0.3,1.8,0.4,2.7c0.2,1.5,0.3,3,0.5,4.4\n\t\tc0.1,1.3,0.3,2.6,0.4,3.9c0.2,1.4,0.3,2.8,0.5,4.2c0.1,0.4,0.1,0.8,0.1,1.3C81.4,67.3,80.1,67.4,78.8,67.6L78.8,67.6z M95,68\n\t\tc-1.2,0-2.4,0-3.6,0c-0.1,0-0.3-0.2-0.3-0.3c-0.2-1.9-0.3-3.8-0.5-5.7c-0.2-1.8-0.3-3.5-0.5-5.3c-0.2-1.8-0.3-3.6-0.5-5.4\n\t\tc0-0.1,0-0.2-0.1-0.4c0.4,0,0.9-0.1,1.3-0.1c1.1,0,2.3,0,3.4,0.1c0.3,0,0.4,0.2,0.4,0.5c0,0.6,0.1,1.1,0.1,1.7c0,2.7,0,5.3,0,8\n\t\tc0,2.1,0.1,4.2,0.1,6.4C95,67.6,95,67.7,95,68L95,68z M78.1,48.3c-0.3-2.2-0.5-4.3-0.8-6.5c0.7,0,1.4,0,2.1,0\n\t\tc0.2,0,0.3,0.1,0.4,0.4c0.2,2,0.4,4,0.6,6C79.6,48.2,78.8,48.3,78.1,48.3L78.1,48.3z M94.6,48.5c0,0.1,0,0.2,0,0.4\n\t\tc-0.8,0-1.5-0.1-2.4-0.1c0-2.1,0-4.2,0-6.3c0.6,0,1.2,0,1.9,0c0.3,0,0.5,0.1,0.5,0.5C94.6,44.8,94.6,46.7,94.6,48.5L94.6,48.5z\n\t\t M77.1,48.4c-0.6,0.1-1.2,0.2-1.8,0.4c-0.4-2.1-0.8-4.2-1.1-6.3c0.7-0.1,1.4-0.2,2.1-0.3c0.3,0,0.2,0.2,0.3,0.4\n\t\tc0.1,0.7,0.1,1.4,0.2,2.1c0.1,1.1,0.2,2.2,0.4,3.3C77.1,48.1,77.1,48.3,77.1,48.4L77.1,48.4z M91.5,48.8c-0.6,0.1-1.2,0.1-1.8,0.2\n\t\tc-0.2-2.1-0.3-4.3-0.5-6.5c0.6,0,1.3,0,1.9,0c0.3,0,0.4,0.1,0.4,0.4c0,0.9,0,1.8,0,2.7C91.5,46.6,91.5,47.7,91.5,48.8L91.5,48.8z\"\n\t\t/>\n</g>\n</svg>",
    "palette": [
      "#FB7299"
    ]
  },
  {
    "id": "chatglm",
    "slug": "chatglm",
    "name": "智谱清言",
    "enName": "Chatglm",
    "svgFile": "chatglm.svg",
    "category": "ai",
    "categoryName": "人工智能与大模型",
    "brandColor": "#1D5EFF",
    "description": "智谱清言（Chatglm）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "智谱清言",
      "Chatglm",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "人工智能与大模型",
      "chatglm"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #1041f3;\n      }\n\n      .cls-1, .cls-2 {\n        fill-rule: evenodd;\n        stroke-width: 0px;\n      }\n\n      .cls-2 {\n        fill: #3762ff;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-2\" d=\"M16.3,59.02c0-5.42,3.2-10.87,9.46-15.16,6.24-4.28,15.11-7.08,25.15-7.08s18.91,2.8,25.15,7.08c3.15,2.17,5.53,4.63,7.12,7.22,1.92-3.56,2.75-7.34,2.3-11.11-.03-.25,0-.5.07-.73-1.28-1.17-2.66-2.26-4.12-3.26-8.01-5.5-18.81-8.74-30.51-8.74s-22.5,3.25-30.51,8.74c-8,5.49-13.6,13.55-13.6,23.04s5.61,17.55,13.59,23.03c8.01,5.5,18.81,8.74,30.51,8.74s22.5-3.25,30.51-8.74c7.99-5.48,13.59-13.54,13.59-23.03,0-6.04-2.27-11.49-5.97-16.07-.19,4.23-1.68,8.28-4.14,11.98.41,1.35.61,2.73.61,4.09,0,5.42-3.2,10.87-9.46,15.16-6.24,4.28-15.11,7.08-25.15,7.08s-18.91-2.8-25.15-7.08c-6.25-4.29-9.46-9.74-9.46-15.16h.01Z\"/>\n  <path class=\"cls-1\" d=\"M16.23,47.94c-2.53,7.22-1.93,13.73,1.36,18.39,3.3,4.67,9.22,7.4,16.84,7.4s16.48-2.77,24.63-8.56c8.15-5.79,13.7-13.26,16.23-20.47,2.53-7.22,1.93-13.73-1.36-18.39-3.3-4.67-9.22-7.4-16.84-7.4s-16.48,2.77-24.63,8.56c-8.15,5.79-13.7,13.26-16.23,20.47ZM7.12,44.72c3.27-9.31,10.17-18.35,19.76-25.16,9.58-6.82,20.38-10.35,30.21-10.35s19.14,3.56,24.73,11.49c5.59,7.93,5.85,17.93,2.59,27.23-3.27,9.31-10.17,18.35-19.76,25.16-9.59,6.81-20.38,10.34-30.22,10.35-9.82,0-19.14-3.56-24.73-11.49-5.59-7.93-5.85-17.93-2.59-27.23h0Z\"/>\n</svg>",
    "palette": [
      "#1D5EFF",
      "#1041F3",
      "#3762FF"
    ]
  },
  {
    "id": "cncf",
    "slug": "cncf",
    "name": "CNCF",
    "enName": "CNCF",
    "svgFile": "cncf.svg",
    "category": "cloud",
    "categoryName": "云原生与基础设施",
    "brandColor": "#93EAFF",
    "description": "CNCF（CNCF）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "CNCF",
      "CNCF",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "云原生与基础设施",
      "cncf"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #93eaff;\n      }\n\n      .cls-2 {\n        fill: #0086ff;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-2\" d=\"M21.51,63.29h-11.32v26.71h26.5v-11.49h-15.18v-15.23ZM78.49,63.41v15.1h-15.18v11.49h26.5v-26.71h-11.45s.12.13.12.13ZM10.18,36.71h11.45l-.12-.12v-15.1h15.18v-11.49H10.18v26.71ZM63.31,10v11.49h15.18v15.22h11.32V10h-26.5Z\"/>\n  <path class=\"cls-1\" d=\"M61.82,36.71l-15.18-15.22h16.67v-11.49h-26.63v11.49l15.18,15.22h9.95ZM48.13,63.29h-9.95l12.57,12.61,2.49,2.61h-16.55v11.49h26.63v-11.61l-7.59-7.5s-7.59-7.6-7.59-7.6ZM78.49,36.71v16.6l-2.61-2.63-12.57-12.61v10.11l7.47,7.5,7.59,7.61h11.45v-26.59h-11.32ZM36.69,51.81l-15.06-15.1h-11.45v26.57h11.32v-16.6l15.18,15.24s0-10.11,0-10.11Z\"/>\n</svg>",
    "palette": [
      "#93EAFF",
      "#0086FF"
    ],
    "darkSvgFile": "cncf_on_dark.svg",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #a64f7a;\n      }\n\n      .cls-2 {\n        fill: #902666;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-2\" d=\"M21.51,63.29h-11.32v26.71h26.5v-11.49h-15.18v-15.23ZM78.49,63.41v15.1h-15.18v11.49h26.5v-26.71h-11.45s.12.13.12.13ZM10.18,36.71h11.45l-.12-.12v-15.1h15.18v-11.49H10.18v26.71ZM63.31,10v11.49h15.18v15.22h11.32V10h-26.5Z\"/>\n  <path class=\"cls-1\" d=\"M61.82,36.71l-15.18-15.22h16.67v-11.49h-26.63v11.49l15.18,15.22h9.95ZM48.13,63.29h-9.95l12.57,12.61,2.49,2.61h-16.55v11.49h26.63v-11.61l-7.59-7.5s-7.59-7.6-7.59-7.6ZM78.49,36.71v16.6l-2.61-2.63-12.57-12.61v10.11l7.47,7.5,7.59,7.61h11.45v-26.59h-11.32ZM36.69,51.81l-15.06-15.1h-11.45v26.57h11.32v-16.6l15.18,15.24s0-10.11,0-10.11Z\"/>\n</svg>"
  },
  {
    "id": "cncf_landscape",
    "slug": "cncf_landscape",
    "name": "CNCF Landscape",
    "enName": "CNCF Landscape",
    "svgFile": "cncf_landscape.svg",
    "category": "cloud",
    "categoryName": "云原生与基础设施",
    "brandColor": "#00D600",
    "description": "CNCF Landscape（CNCF Landscape）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "CNCF Landscape",
      "CNCF Landscape",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "云原生与基础设施",
      "cncf_landscape"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #00d600;\n      }\n\n      .cls-2 {\n        fill: #93eaff;\n      }\n\n      .cls-3 {\n        fill: #0086ff;\n      }\n\n      .cls-4 {\n        fill: #cbf4f7;\n      }\n\n      .cls-5 {\n        fill: #ffce00;\n      }\n\n      .cls-6 {\n        fill: #ccc;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-4\" d=\"M78.56,36.7v-15.25h-31.9l-10.01.09-.09-.09h-15.12v15.12l.09.13-.09,10.01v15.64c5.89-4.77,11.74-9.49,17.59-14.3,1.17-.95,1.95-.95,3.03.17,4.29,4.42,12.28,12.24,16.62,16.62.91.95,16.41,16.99,19.79,19.42l.09-30.92s0-16.64,0-16.64Z\"/>\n  <path class=\"cls-6\" d=\"M84.91,90l-1.4-21.77-12.62-12.62-19.22,19.22v15.17h33.24Z\"/>\n  <path class=\"cls-1\" d=\"M78.56,78.85l-29.56-29.56c-6.21-6.21-16.29-6.21-22.5,0l-11.56,11.56v18h63.63Z\"/>\n  <path class=\"cls-3\" d=\"M36.65,83.24v-4.64h-15.21v-15.25h-11.44v26.65h26.65v-6.76ZM90,63.35h-11.53l.09.09v15.17h-15.12l-.09-.09v11.48h26.65v-26.65ZM14.68,36.7h6.85l-.09-.13v-15.12h15.12l.09.09v-11.53H10v26.7h4.68ZM63.35,13.64v7.8h15.21v15.25h11.44V10h-26.65v3.64Z\"/>\n  <path class=\"cls-2\" d=\"M36.65,13.64v7.89l10.01-.09h16.68v-11.44h-26.7v3.64ZM63.35,78.52l-10.05.09h-16.64v11.4h26.7v-11.48ZM84.28,36.7h-5.72v16.64l-.09,9.79v.22h11.53v-26.65h-5.72ZM14.68,63.35h6.76v-16.64l.09-10.01h-11.53v26.65h4.68Z\"/>\n  <path class=\"cls-5\" d=\"M60.5,27.89c-4.48,0-8.05,3.58-7.97,7.93.08,4.44,3.61,7.93,8.01,7.93s7.9-3.61,7.9-7.9-3.5-8.01-7.93-7.97Z\"/>\n</svg>",
    "palette": [
      "#00D600",
      "#93EAFF",
      "#0086FF",
      "#CBF4F7"
    ]
  },
  {
    "id": "cncf_on_dark",
    "slug": "cncf_on_dark",
    "name": "CNCF（暗色模式）",
    "enName": "Cncf_on_dark",
    "svgFile": "cncf_on_dark.svg",
    "darkSvgFile": "cncf_on_dark.svg",
    "category": "cloud",
    "categoryName": "云原生与基础设施",
    "brandColor": "#A64F7A",
    "description": "CNCF（暗色模式）（Cncf_on_dark）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "CNCF（暗色模式）",
      "Cncf_on_dark",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "云原生与基础设施",
      "cncf_on_dark"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #a64f7a;\n      }\n\n      .cls-2 {\n        fill: #902666;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-2\" d=\"M21.51,63.29h-11.32v26.71h26.5v-11.49h-15.18v-15.23ZM78.49,63.41v15.1h-15.18v11.49h26.5v-26.71h-11.45s.12.13.12.13ZM10.18,36.71h11.45l-.12-.12v-15.1h15.18v-11.49H10.18v26.71ZM63.31,10v11.49h15.18v15.22h11.32V10h-26.5Z\"/>\n  <path class=\"cls-1\" d=\"M61.82,36.71l-15.18-15.22h16.67v-11.49h-26.63v11.49l15.18,15.22h9.95ZM48.13,63.29h-9.95l12.57,12.61,2.49,2.61h-16.55v11.49h26.63v-11.61l-7.59-7.5s-7.59-7.6-7.59-7.6ZM78.49,36.71v16.6l-2.61-2.63-12.57-12.61v10.11l7.47,7.5,7.59,7.61h11.45v-26.59h-11.32ZM36.69,51.81l-15.06-15.1h-11.45v26.57h11.32v-16.6l15.18,15.24s0-10.11,0-10.11Z\"/>\n</svg>",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #a64f7a;\n      }\n\n      .cls-2 {\n        fill: #902666;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-2\" d=\"M21.51,63.29h-11.32v26.71h26.5v-11.49h-15.18v-15.23ZM78.49,63.41v15.1h-15.18v11.49h26.5v-26.71h-11.45s.12.13.12.13ZM10.18,36.71h11.45l-.12-.12v-15.1h15.18v-11.49H10.18v26.71ZM63.31,10v11.49h15.18v15.22h11.32V10h-26.5Z\"/>\n  <path class=\"cls-1\" d=\"M61.82,36.71l-15.18-15.22h16.67v-11.49h-26.63v11.49l15.18,15.22h9.95ZM48.13,63.29h-9.95l12.57,12.61,2.49,2.61h-16.55v11.49h26.63v-11.61l-7.59-7.5s-7.59-7.6-7.59-7.6ZM78.49,36.71v16.6l-2.61-2.63-12.57-12.61v10.11l7.47,7.5,7.59,7.61h11.45v-26.59h-11.32ZM36.69,51.81l-15.06-15.1h-11.45v26.57h11.32v-16.6l15.18,15.24s0-10.11,0-10.11Z\"/>\n</svg>",
    "palette": [
      "#A64F7A",
      "#902666"
    ]
  },
  {
    "id": "copaw",
    "slug": "copaw",
    "name": "CoPaw",
    "enName": "CoPaw",
    "svgFile": "copaw.svg",
    "category": "ai",
    "categoryName": "人工智能与大模型",
    "brandColor": "#FF6A00",
    "description": "CoPaw（CoPaw）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "CoPaw",
      "CoPaw",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "人工智能与大模型",
      "copaw"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #0618f4;\n      }\n    </style>\n  </defs>\n  <path d=\"M80.97,75.3c-1.7,3.89-4.05,7.3-7.05,10.23-3.01,2.92-6.55,5.24-10.63,6.93-4.08,1.69-8.55,2.54-13.4,2.54s-9.21-.83-13.29-2.48c-4.08-1.66-7.61-3.93-10.57-6.82-2.97-2.89-5.3-6.28-6.99-10.17-1.7-3.89-2.54-8.07-2.54-12.55v-.22c0-4.47.85-8.65,2.54-12.54,1.69-3.89,4.04-7.3,7.05-10.23,3.01-2.92,6.55-5.24,10.63-6.93,4.08-1.69,8.55-2.54,13.41-2.54s9.2.83,13.29,2.48c4.08,1.66,7.61,3.92,10.57,6.82,2.96,2.89,5.29,6.27,6.99,10.17,1.69,3.89,2.54,8.07,2.54,12.54v.23c0,4.47-.85,8.65-2.54,12.54h0ZM66.18,62.76c0-2.31-.39-4.48-1.16-6.52s-1.89-3.85-3.35-5.44c-1.46-1.58-3.2-2.83-5.2-3.75-2-.93-4.2-1.39-6.58-1.39-2.54,0-4.8.44-6.76,1.33-1.96.88-3.64,2.1-5.03,3.64-1.39,1.54-2.44,3.33-3.18,5.37s-1.09,4.22-1.09,6.52v.23c0,2.31.38,4.48,1.15,6.52.77,2.04,1.89,3.85,3.35,5.44,1.46,1.58,3.18,2.83,5.14,3.75,1.96.92,4.18,1.38,6.64,1.38s4.8-.44,6.76-1.33c1.96-.88,3.64-2.1,5.03-3.64,1.38-1.54,2.44-3.33,3.17-5.37s1.1-4.22,1.1-6.54v-.22h0Z\"/>\n  <path class=\"cls-1\" d=\"M58.23,16.89c-.45,1.03-1.07,1.94-1.87,2.72-.8.78-1.74,1.39-2.82,1.84s-2.27.67-3.56.67-2.44-.22-3.53-.66c-1.08-.44-2.02-1.04-2.81-1.81-.79-.77-1.41-1.67-1.86-2.7-.45-1.03-.67-2.14-.67-3.33v-.06c0-1.19.22-2.3.67-3.33.45-1.03,1.07-1.94,1.87-2.72.8-.78,1.74-1.39,2.82-1.84,1.08-.45,2.27-.67,3.56-.67s2.44.22,3.53.66c1.08.44,2.02,1.04,2.81,1.81.79.77,1.41,1.66,1.86,2.7.45,1.03.67,2.14.67,3.33v.06c0,1.19-.22,2.3-.67,3.33h0Z\"/>\n  <path class=\"cls-1\" d=\"M36.57,23.24c-.45,1.03-1.07,1.94-1.87,2.72-.8.78-1.74,1.39-2.82,1.84s-2.27.67-3.56.67-2.44-.22-3.53-.66c-1.08-.44-2.02-1.04-2.81-1.81-.79-.77-1.41-1.67-1.86-2.7-.45-1.03-.67-2.14-.67-3.33v-.06c0-1.19.22-2.3.67-3.33.45-1.03,1.07-1.94,1.87-2.72.8-.78,1.74-1.39,2.82-1.84s2.27-.67,3.56-.67,2.44.22,3.53.66c1.08.44,2.02,1.04,2.81,1.81.79.77,1.41,1.66,1.86,2.7s.67,2.14.67,3.33v.06c0,1.19-.22,2.3-.67,3.33h0Z\"/>\n  <path class=\"cls-1\" d=\"M79.88,23.24c-.45,1.03-1.07,1.94-1.87,2.72-.8.78-1.74,1.39-2.82,1.84s-2.27.67-3.56.67-2.44-.22-3.53-.66c-1.08-.44-2.02-1.04-2.81-1.81-.79-.77-1.41-1.67-1.86-2.7-.45-1.03-.67-2.14-.67-3.33v-.06c0-1.19.22-2.3.67-3.33.45-1.03,1.07-1.94,1.87-2.72.8-.78,1.74-1.39,2.82-1.84s2.27-.67,3.56-.67,2.44.22,3.53.66c1.08.44,2.02,1.04,2.81,1.81.79.77,1.41,1.66,1.86,2.7s.67,2.14.67,3.33v.06c0,1.19-.22,2.3-.67,3.33h0Z\"/>\n</svg>",
    "palette": [
      "#FF6A00",
      "#0618F4"
    ],
    "darkSvgFile": "copaw_on_dark.svg",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #0618f4;\n      }\n\n      .cls-2 {\n        fill: #ccc;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-2\" d=\"M80.97,75.3c-1.7,3.89-4.05,7.3-7.05,10.23-3.01,2.92-6.55,5.24-10.63,6.93-4.08,1.69-8.55,2.54-13.4,2.54s-9.21-.83-13.29-2.48c-4.08-1.66-7.61-3.93-10.57-6.82-2.97-2.89-5.3-6.28-6.99-10.17-1.7-3.89-2.54-8.07-2.54-12.55v-.22c0-4.47.85-8.65,2.54-12.54,1.69-3.89,4.04-7.3,7.05-10.23,3.01-2.92,6.55-5.24,10.63-6.93,4.08-1.69,8.55-2.54,13.41-2.54s9.2.83,13.29,2.48c4.08,1.66,7.61,3.92,10.57,6.82,2.96,2.89,5.29,6.27,6.99,10.17,1.69,3.89,2.54,8.07,2.54,12.54v.23c0,4.47-.85,8.65-2.54,12.54h0ZM66.18,62.76c0-2.31-.39-4.48-1.16-6.52s-1.89-3.85-3.35-5.44c-1.46-1.58-3.2-2.83-5.2-3.75-2-.93-4.2-1.39-6.58-1.39-2.54,0-4.8.44-6.76,1.33-1.96.88-3.64,2.1-5.03,3.64-1.39,1.54-2.44,3.33-3.18,5.37s-1.09,4.22-1.09,6.52v.23c0,2.31.38,4.48,1.15,6.52.77,2.04,1.89,3.85,3.35,5.44,1.46,1.58,3.18,2.83,5.14,3.75,1.96.92,4.18,1.38,6.64,1.38s4.8-.44,6.76-1.33c1.96-.88,3.64-2.1,5.03-3.64,1.38-1.54,2.44-3.33,3.17-5.37s1.1-4.22,1.1-6.54v-.22h0Z\"/>\n  <path class=\"cls-1\" d=\"M58.23,16.89c-.45,1.03-1.07,1.94-1.87,2.72-.8.78-1.74,1.39-2.82,1.84s-2.27.67-3.56.67-2.44-.22-3.53-.66c-1.08-.44-2.02-1.04-2.81-1.81-.79-.77-1.41-1.67-1.86-2.7-.45-1.03-.67-2.14-.67-3.33v-.06c0-1.19.22-2.3.67-3.33.45-1.03,1.07-1.94,1.87-2.72.8-.78,1.74-1.39,2.82-1.84,1.08-.45,2.27-.67,3.56-.67s2.44.22,3.53.66c1.08.44,2.02,1.04,2.81,1.81.79.77,1.41,1.66,1.86,2.7.45,1.03.67,2.14.67,3.33v.06c0,1.19-.22,2.3-.67,3.33h0Z\"/>\n  <path class=\"cls-1\" d=\"M36.57,23.24c-.45,1.03-1.07,1.94-1.87,2.72-.8.78-1.74,1.39-2.82,1.84s-2.27.67-3.56.67-2.44-.22-3.53-.66c-1.08-.44-2.02-1.04-2.81-1.81-.79-.77-1.41-1.67-1.86-2.7-.45-1.03-.67-2.14-.67-3.33v-.06c0-1.19.22-2.3.67-3.33.45-1.03,1.07-1.94,1.87-2.72.8-.78,1.74-1.39,2.82-1.84s2.27-.67,3.56-.67,2.44.22,3.53.66c1.08.44,2.02,1.04,2.81,1.81.79.77,1.41,1.66,1.86,2.7s.67,2.14.67,3.33v.06c0,1.19-.22,2.3-.67,3.33h0Z\"/>\n  <path class=\"cls-1\" d=\"M79.88,23.24c-.45,1.03-1.07,1.94-1.87,2.72-.8.78-1.74,1.39-2.82,1.84s-2.27.67-3.56.67-2.44-.22-3.53-.66c-1.08-.44-2.02-1.04-2.81-1.81-.79-.77-1.41-1.67-1.86-2.7-.45-1.03-.67-2.14-.67-3.33v-.06c0-1.19.22-2.3.67-3.33.45-1.03,1.07-1.94,1.87-2.72.8-.78,1.74-1.39,2.82-1.84s2.27-.67,3.56-.67,2.44.22,3.53.66c1.08.44,2.02,1.04,2.81,1.81.79.77,1.41,1.66,1.86,2.7s.67,2.14.67,3.33v.06c0,1.19-.22,2.3-.67,3.33h0Z\"/>\n</svg>"
  },
  {
    "id": "copaw_on_dark",
    "slug": "copaw_on_dark",
    "name": "CoPaw（暗色模式）",
    "enName": "Copaw_on_dark",
    "svgFile": "copaw_on_dark.svg",
    "darkSvgFile": "copaw_on_dark.svg",
    "category": "ai",
    "categoryName": "人工智能与大模型",
    "brandColor": "#0618F4",
    "description": "CoPaw（暗色模式）（Copaw_on_dark）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "CoPaw（暗色模式）",
      "Copaw_on_dark",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "人工智能与大模型",
      "copaw_on_dark"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #0618f4;\n      }\n\n      .cls-2 {\n        fill: #ccc;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-2\" d=\"M80.97,75.3c-1.7,3.89-4.05,7.3-7.05,10.23-3.01,2.92-6.55,5.24-10.63,6.93-4.08,1.69-8.55,2.54-13.4,2.54s-9.21-.83-13.29-2.48c-4.08-1.66-7.61-3.93-10.57-6.82-2.97-2.89-5.3-6.28-6.99-10.17-1.7-3.89-2.54-8.07-2.54-12.55v-.22c0-4.47.85-8.65,2.54-12.54,1.69-3.89,4.04-7.3,7.05-10.23,3.01-2.92,6.55-5.24,10.63-6.93,4.08-1.69,8.55-2.54,13.41-2.54s9.2.83,13.29,2.48c4.08,1.66,7.61,3.92,10.57,6.82,2.96,2.89,5.29,6.27,6.99,10.17,1.69,3.89,2.54,8.07,2.54,12.54v.23c0,4.47-.85,8.65-2.54,12.54h0ZM66.18,62.76c0-2.31-.39-4.48-1.16-6.52s-1.89-3.85-3.35-5.44c-1.46-1.58-3.2-2.83-5.2-3.75-2-.93-4.2-1.39-6.58-1.39-2.54,0-4.8.44-6.76,1.33-1.96.88-3.64,2.1-5.03,3.64-1.39,1.54-2.44,3.33-3.18,5.37s-1.09,4.22-1.09,6.52v.23c0,2.31.38,4.48,1.15,6.52.77,2.04,1.89,3.85,3.35,5.44,1.46,1.58,3.18,2.83,5.14,3.75,1.96.92,4.18,1.38,6.64,1.38s4.8-.44,6.76-1.33c1.96-.88,3.64-2.1,5.03-3.64,1.38-1.54,2.44-3.33,3.17-5.37s1.1-4.22,1.1-6.54v-.22h0Z\"/>\n  <path class=\"cls-1\" d=\"M58.23,16.89c-.45,1.03-1.07,1.94-1.87,2.72-.8.78-1.74,1.39-2.82,1.84s-2.27.67-3.56.67-2.44-.22-3.53-.66c-1.08-.44-2.02-1.04-2.81-1.81-.79-.77-1.41-1.67-1.86-2.7-.45-1.03-.67-2.14-.67-3.33v-.06c0-1.19.22-2.3.67-3.33.45-1.03,1.07-1.94,1.87-2.72.8-.78,1.74-1.39,2.82-1.84,1.08-.45,2.27-.67,3.56-.67s2.44.22,3.53.66c1.08.44,2.02,1.04,2.81,1.81.79.77,1.41,1.66,1.86,2.7.45,1.03.67,2.14.67,3.33v.06c0,1.19-.22,2.3-.67,3.33h0Z\"/>\n  <path class=\"cls-1\" d=\"M36.57,23.24c-.45,1.03-1.07,1.94-1.87,2.72-.8.78-1.74,1.39-2.82,1.84s-2.27.67-3.56.67-2.44-.22-3.53-.66c-1.08-.44-2.02-1.04-2.81-1.81-.79-.77-1.41-1.67-1.86-2.7-.45-1.03-.67-2.14-.67-3.33v-.06c0-1.19.22-2.3.67-3.33.45-1.03,1.07-1.94,1.87-2.72.8-.78,1.74-1.39,2.82-1.84s2.27-.67,3.56-.67,2.44.22,3.53.66c1.08.44,2.02,1.04,2.81,1.81.79.77,1.41,1.66,1.86,2.7s.67,2.14.67,3.33v.06c0,1.19-.22,2.3-.67,3.33h0Z\"/>\n  <path class=\"cls-1\" d=\"M79.88,23.24c-.45,1.03-1.07,1.94-1.87,2.72-.8.78-1.74,1.39-2.82,1.84s-2.27.67-3.56.67-2.44-.22-3.53-.66c-1.08-.44-2.02-1.04-2.81-1.81-.79-.77-1.41-1.67-1.86-2.7-.45-1.03-.67-2.14-.67-3.33v-.06c0-1.19.22-2.3.67-3.33.45-1.03,1.07-1.94,1.87-2.72.8-.78,1.74-1.39,2.82-1.84s2.27-.67,3.56-.67,2.44.22,3.53.66c1.08.44,2.02,1.04,2.81,1.81.79.77,1.41,1.66,1.86,2.7s.67,2.14.67,3.33v.06c0,1.19-.22,2.3-.67,3.33h0Z\"/>\n</svg>",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #0618f4;\n      }\n\n      .cls-2 {\n        fill: #ccc;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-2\" d=\"M80.97,75.3c-1.7,3.89-4.05,7.3-7.05,10.23-3.01,2.92-6.55,5.24-10.63,6.93-4.08,1.69-8.55,2.54-13.4,2.54s-9.21-.83-13.29-2.48c-4.08-1.66-7.61-3.93-10.57-6.82-2.97-2.89-5.3-6.28-6.99-10.17-1.7-3.89-2.54-8.07-2.54-12.55v-.22c0-4.47.85-8.65,2.54-12.54,1.69-3.89,4.04-7.3,7.05-10.23,3.01-2.92,6.55-5.24,10.63-6.93,4.08-1.69,8.55-2.54,13.41-2.54s9.2.83,13.29,2.48c4.08,1.66,7.61,3.92,10.57,6.82,2.96,2.89,5.29,6.27,6.99,10.17,1.69,3.89,2.54,8.07,2.54,12.54v.23c0,4.47-.85,8.65-2.54,12.54h0ZM66.18,62.76c0-2.31-.39-4.48-1.16-6.52s-1.89-3.85-3.35-5.44c-1.46-1.58-3.2-2.83-5.2-3.75-2-.93-4.2-1.39-6.58-1.39-2.54,0-4.8.44-6.76,1.33-1.96.88-3.64,2.1-5.03,3.64-1.39,1.54-2.44,3.33-3.18,5.37s-1.09,4.22-1.09,6.52v.23c0,2.31.38,4.48,1.15,6.52.77,2.04,1.89,3.85,3.35,5.44,1.46,1.58,3.18,2.83,5.14,3.75,1.96.92,4.18,1.38,6.64,1.38s4.8-.44,6.76-1.33c1.96-.88,3.64-2.1,5.03-3.64,1.38-1.54,2.44-3.33,3.17-5.37s1.1-4.22,1.1-6.54v-.22h0Z\"/>\n  <path class=\"cls-1\" d=\"M58.23,16.89c-.45,1.03-1.07,1.94-1.87,2.72-.8.78-1.74,1.39-2.82,1.84s-2.27.67-3.56.67-2.44-.22-3.53-.66c-1.08-.44-2.02-1.04-2.81-1.81-.79-.77-1.41-1.67-1.86-2.7-.45-1.03-.67-2.14-.67-3.33v-.06c0-1.19.22-2.3.67-3.33.45-1.03,1.07-1.94,1.87-2.72.8-.78,1.74-1.39,2.82-1.84,1.08-.45,2.27-.67,3.56-.67s2.44.22,3.53.66c1.08.44,2.02,1.04,2.81,1.81.79.77,1.41,1.66,1.86,2.7.45,1.03.67,2.14.67,3.33v.06c0,1.19-.22,2.3-.67,3.33h0Z\"/>\n  <path class=\"cls-1\" d=\"M36.57,23.24c-.45,1.03-1.07,1.94-1.87,2.72-.8.78-1.74,1.39-2.82,1.84s-2.27.67-3.56.67-2.44-.22-3.53-.66c-1.08-.44-2.02-1.04-2.81-1.81-.79-.77-1.41-1.67-1.86-2.7-.45-1.03-.67-2.14-.67-3.33v-.06c0-1.19.22-2.3.67-3.33.45-1.03,1.07-1.94,1.87-2.72.8-.78,1.74-1.39,2.82-1.84s2.27-.67,3.56-.67,2.44.22,3.53.66c1.08.44,2.02,1.04,2.81,1.81.79.77,1.41,1.66,1.86,2.7s.67,2.14.67,3.33v.06c0,1.19-.22,2.3-.67,3.33h0Z\"/>\n  <path class=\"cls-1\" d=\"M79.88,23.24c-.45,1.03-1.07,1.94-1.87,2.72-.8.78-1.74,1.39-2.82,1.84s-2.27.67-3.56.67-2.44-.22-3.53-.66c-1.08-.44-2.02-1.04-2.81-1.81-.79-.77-1.41-1.67-1.86-2.7-.45-1.03-.67-2.14-.67-3.33v-.06c0-1.19.22-2.3.67-3.33.45-1.03,1.07-1.94,1.87-2.72.8-.78,1.74-1.39,2.82-1.84s2.27-.67,3.56-.67,2.44.22,3.53.66c1.08.44,2.02,1.04,2.81,1.81.79.77,1.41,1.66,1.86,2.7s.67,2.14.67,3.33v.06c0,1.19-.22,2.3-.67,3.33h0Z\"/>\n</svg>",
    "palette": [
      "#0618F4",
      "#CCCCCC"
    ]
  },
  {
    "id": "coze",
    "slug": "coze",
    "name": "扣子",
    "enName": "Coze",
    "svgFile": "coze.svg",
    "category": "ai",
    "categoryName": "人工智能与大模型",
    "brandColor": "#4D6BFE",
    "description": "扣子（Coze）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "扣子",
      "Coze",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "人工智能与大模型",
      "coze"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .f {\n        fill: #fff;\n        fill-rule: evenodd;\n      }\n\n      .f, .g, .h, .i, .j {\n        stroke-width: 0px;\n      }\n\n      .g {\n        fill: url(#c);\n      }\n\n      .h {\n        fill: url(#b);\n      }\n\n      .i {\n        fill: url(#d);\n      }\n\n      .j {\n        fill: #4d53e8;\n      }\n    </style>\n    <linearGradient id=\"b\" data-name=\"3\" x1=\"59.48\" y1=\"716.99\" x2=\"59.16\" y2=\"703.99\" gradientTransform=\"translate(0 770) scale(1 -1)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\"0\" stop-color=\"#272dcc\"/>\n      <stop offset=\"1\" stop-color=\"#9a9df2\"/>\n    </linearGradient>\n    <linearGradient id=\"c\" data-name=\"2\" x1=\"50.32\" y1=\"709.49\" x2=\"48.98\" y2=\"704.49\" gradientTransform=\"translate(0 770) scale(1 -1)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\"0\" stop-color=\"#2b33e6\"/>\n      <stop offset=\"1\" stop-color=\"#a19af2\"/>\n    </linearGradient>\n    <linearGradient id=\"d\" data-name=\"3\" x1=\"41.34\" y1=\"718.33\" x2=\"40.07\" y2=\"692.39\" xlink:href=\"#b\"/>\n  </defs>\n  <path class=\"j\" d=\"M20.08,10h59.84c5.56,0,10.08,4.52,10.08,10.08v59.83c0,5.56-4.52,10.08-10.08,10.08H20.08c-5.56,0-10.08-4.52-10.08-10.08V20.08c0-5.56,4.52-10.08,10.08-10.08Z\"/>\n  <path class=\"f\" d=\"M50.34,22.6c-11.57,0-20.94,9.38-20.94,20.95h0v8.79h-5.03c-5.77,0-7.08,8.09-1.6,9.91l6.63,2.2v3.79c0,3.75,3.95,6.19,7.3,4.51l3.67-1.83c.17-.09.37,0,.43.18,2.97,9.29,16.11,9.29,19.08,0,.05-.16.23-.25.39-.2.02,0,.03.01.05.02l3.67,1.83c3.35,1.68,7.29-.76,7.29-4.51v-3.79l6.62-2.2c5.48-1.82,4.18-9.91-1.6-9.91h-5.03v-8.79c0-11.57-9.38-20.95-20.94-20.95h0Z\"/>\n  <path class=\"h\" d=\"M57.42,54.37c0-1.12.91-2.03,2.03-2.03s2.03.91,2.03,2.03h0c0,1.12-.91,2.03-2.03,2.03s-2.03-.91-2.03-2.03Z\"/>\n  <path class=\"g\" d=\"M43.88,61.83c-.77-.81-.74-2.1.08-2.87.78-.74,2.01-.74,2.79,0,1.98,1.98,5.18,1.98,7.16,0h0c.79-.79,2.08-.79,2.87,0s.79,2.08,0,2.87h0c-3.56,3.56-9.33,3.56-12.89,0h0s0,0,0,0Z\"/>\n  <path class=\"i\" d=\"M41.21,50.31c-1.12,0-2.03.9-2.03,2.02,0,0,0,0,0,0v4.05c0,1.12.91,2.03,2.03,2.03s2.03-.91,2.03-2.03v-4.05c0-1.12-.9-2.03-2.02-2.03h0Z\"/>\n</svg>",
    "palette": [
      "#4D6BFE",
      "#4D53E8",
      "#272DCC",
      "#9A9DF2"
    ],
    "darkSvgFile": "coze_on_dark.svg",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .f {\n        fill: url(#c);\n      }\n\n      .f, .g, .h, .i, .j {\n        stroke-width: 0px;\n      }\n\n      .g {\n        fill: url(#b);\n      }\n\n      .h {\n        fill: #ccc;\n        fill-rule: evenodd;\n      }\n\n      .i {\n        fill: url(#d);\n      }\n\n      .j {\n        fill: #4d53e8;\n      }\n    </style>\n    <linearGradient id=\"b\" data-name=\"3\" x1=\"59.48\" y1=\"716.99\" x2=\"59.16\" y2=\"703.99\" gradientTransform=\"translate(0 770) scale(1 -1)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\"0\" stop-color=\"#272dcc\"/>\n      <stop offset=\"1\" stop-color=\"#9a9df2\"/>\n    </linearGradient>\n    <linearGradient id=\"c\" data-name=\"2\" x1=\"50.32\" y1=\"709.49\" x2=\"48.98\" y2=\"704.49\" gradientTransform=\"translate(0 770) scale(1 -1)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\"0\" stop-color=\"#2b33e6\"/>\n      <stop offset=\"1\" stop-color=\"#a19af2\"/>\n    </linearGradient>\n    <linearGradient id=\"d\" data-name=\"3\" x1=\"41.34\" y1=\"718.33\" x2=\"40.07\" y2=\"692.39\" xlink:href=\"#b\"/>\n  </defs>\n  <path class=\"j\" d=\"M20.08,10h59.84c5.56,0,10.08,4.52,10.08,10.08v59.83c0,5.56-4.52,10.08-10.08,10.08H20.08c-5.56,0-10.08-4.52-10.08-10.08V20.08c0-5.56,4.52-10.08,10.08-10.08Z\"/>\n  <path class=\"h\" d=\"M50.34,22.6c-11.57,0-20.94,9.38-20.94,20.95h0v8.79h-5.03c-5.77,0-7.08,8.09-1.6,9.91l6.63,2.2v3.79c0,3.75,3.95,6.19,7.3,4.51l3.67-1.83c.17-.09.37,0,.43.18,2.97,9.29,16.11,9.29,19.08,0,.05-.16.23-.25.39-.2.02,0,.03.01.05.02l3.67,1.83c3.35,1.68,7.29-.76,7.29-4.51v-3.79l6.62-2.2c5.48-1.82,4.18-9.91-1.6-9.91h-5.03v-8.79c0-11.57-9.38-20.95-20.94-20.95h0Z\"/>\n  <path class=\"g\" d=\"M57.42,54.37c0-1.12.91-2.03,2.03-2.03s2.03.91,2.03,2.03h0c0,1.12-.91,2.03-2.03,2.03s-2.03-.91-2.03-2.03Z\"/>\n  <path class=\"f\" d=\"M43.88,61.83c-.77-.81-.74-2.1.08-2.87.78-.74,2.01-.74,2.79,0,1.98,1.98,5.18,1.98,7.16,0h0c.79-.79,2.08-.79,2.87,0s.79,2.08,0,2.87h0c-3.56,3.56-9.33,3.56-12.89,0h0s0,0,0,0Z\"/>\n  <path class=\"i\" d=\"M41.21,50.31c-1.12,0-2.03.9-2.03,2.02,0,0,0,0,0,0v4.05c0,1.12.91,2.03,2.03,2.03s2.03-.91,2.03-2.03v-4.05c0-1.12-.9-2.03-2.02-2.03h0Z\"/>\n</svg>"
  },
  {
    "id": "coze_on_dark",
    "slug": "coze_on_dark",
    "name": "扣子（暗色模式）",
    "enName": "Coze_on_dark",
    "svgFile": "coze_on_dark.svg",
    "darkSvgFile": "coze_on_dark.svg",
    "category": "ai",
    "categoryName": "人工智能与大模型",
    "brandColor": "#CCCCCC",
    "description": "扣子（暗色模式）（Coze_on_dark）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "扣子（暗色模式）",
      "Coze_on_dark",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "人工智能与大模型",
      "coze_on_dark"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .f {\n        fill: url(#c);\n      }\n\n      .f, .g, .h, .i, .j {\n        stroke-width: 0px;\n      }\n\n      .g {\n        fill: url(#b);\n      }\n\n      .h {\n        fill: #ccc;\n        fill-rule: evenodd;\n      }\n\n      .i {\n        fill: url(#d);\n      }\n\n      .j {\n        fill: #4d53e8;\n      }\n    </style>\n    <linearGradient id=\"b\" data-name=\"3\" x1=\"59.48\" y1=\"716.99\" x2=\"59.16\" y2=\"703.99\" gradientTransform=\"translate(0 770) scale(1 -1)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\"0\" stop-color=\"#272dcc\"/>\n      <stop offset=\"1\" stop-color=\"#9a9df2\"/>\n    </linearGradient>\n    <linearGradient id=\"c\" data-name=\"2\" x1=\"50.32\" y1=\"709.49\" x2=\"48.98\" y2=\"704.49\" gradientTransform=\"translate(0 770) scale(1 -1)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\"0\" stop-color=\"#2b33e6\"/>\n      <stop offset=\"1\" stop-color=\"#a19af2\"/>\n    </linearGradient>\n    <linearGradient id=\"d\" data-name=\"3\" x1=\"41.34\" y1=\"718.33\" x2=\"40.07\" y2=\"692.39\" xlink:href=\"#b\"/>\n  </defs>\n  <path class=\"j\" d=\"M20.08,10h59.84c5.56,0,10.08,4.52,10.08,10.08v59.83c0,5.56-4.52,10.08-10.08,10.08H20.08c-5.56,0-10.08-4.52-10.08-10.08V20.08c0-5.56,4.52-10.08,10.08-10.08Z\"/>\n  <path class=\"h\" d=\"M50.34,22.6c-11.57,0-20.94,9.38-20.94,20.95h0v8.79h-5.03c-5.77,0-7.08,8.09-1.6,9.91l6.63,2.2v3.79c0,3.75,3.95,6.19,7.3,4.51l3.67-1.83c.17-.09.37,0,.43.18,2.97,9.29,16.11,9.29,19.08,0,.05-.16.23-.25.39-.2.02,0,.03.01.05.02l3.67,1.83c3.35,1.68,7.29-.76,7.29-4.51v-3.79l6.62-2.2c5.48-1.82,4.18-9.91-1.6-9.91h-5.03v-8.79c0-11.57-9.38-20.95-20.94-20.95h0Z\"/>\n  <path class=\"g\" d=\"M57.42,54.37c0-1.12.91-2.03,2.03-2.03s2.03.91,2.03,2.03h0c0,1.12-.91,2.03-2.03,2.03s-2.03-.91-2.03-2.03Z\"/>\n  <path class=\"f\" d=\"M43.88,61.83c-.77-.81-.74-2.1.08-2.87.78-.74,2.01-.74,2.79,0,1.98,1.98,5.18,1.98,7.16,0h0c.79-.79,2.08-.79,2.87,0s.79,2.08,0,2.87h0c-3.56,3.56-9.33,3.56-12.89,0h0s0,0,0,0Z\"/>\n  <path class=\"i\" d=\"M41.21,50.31c-1.12,0-2.03.9-2.03,2.02,0,0,0,0,0,0v4.05c0,1.12.91,2.03,2.03,2.03s2.03-.91,2.03-2.03v-4.05c0-1.12-.9-2.03-2.02-2.03h0Z\"/>\n</svg>",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .f {\n        fill: url(#c);\n      }\n\n      .f, .g, .h, .i, .j {\n        stroke-width: 0px;\n      }\n\n      .g {\n        fill: url(#b);\n      }\n\n      .h {\n        fill: #ccc;\n        fill-rule: evenodd;\n      }\n\n      .i {\n        fill: url(#d);\n      }\n\n      .j {\n        fill: #4d53e8;\n      }\n    </style>\n    <linearGradient id=\"b\" data-name=\"3\" x1=\"59.48\" y1=\"716.99\" x2=\"59.16\" y2=\"703.99\" gradientTransform=\"translate(0 770) scale(1 -1)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\"0\" stop-color=\"#272dcc\"/>\n      <stop offset=\"1\" stop-color=\"#9a9df2\"/>\n    </linearGradient>\n    <linearGradient id=\"c\" data-name=\"2\" x1=\"50.32\" y1=\"709.49\" x2=\"48.98\" y2=\"704.49\" gradientTransform=\"translate(0 770) scale(1 -1)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\"0\" stop-color=\"#2b33e6\"/>\n      <stop offset=\"1\" stop-color=\"#a19af2\"/>\n    </linearGradient>\n    <linearGradient id=\"d\" data-name=\"3\" x1=\"41.34\" y1=\"718.33\" x2=\"40.07\" y2=\"692.39\" xlink:href=\"#b\"/>\n  </defs>\n  <path class=\"j\" d=\"M20.08,10h59.84c5.56,0,10.08,4.52,10.08,10.08v59.83c0,5.56-4.52,10.08-10.08,10.08H20.08c-5.56,0-10.08-4.52-10.08-10.08V20.08c0-5.56,4.52-10.08,10.08-10.08Z\"/>\n  <path class=\"h\" d=\"M50.34,22.6c-11.57,0-20.94,9.38-20.94,20.95h0v8.79h-5.03c-5.77,0-7.08,8.09-1.6,9.91l6.63,2.2v3.79c0,3.75,3.95,6.19,7.3,4.51l3.67-1.83c.17-.09.37,0,.43.18,2.97,9.29,16.11,9.29,19.08,0,.05-.16.23-.25.39-.2.02,0,.03.01.05.02l3.67,1.83c3.35,1.68,7.29-.76,7.29-4.51v-3.79l6.62-2.2c5.48-1.82,4.18-9.91-1.6-9.91h-5.03v-8.79c0-11.57-9.38-20.95-20.94-20.95h0Z\"/>\n  <path class=\"g\" d=\"M57.42,54.37c0-1.12.91-2.03,2.03-2.03s2.03.91,2.03,2.03h0c0,1.12-.91,2.03-2.03,2.03s-2.03-.91-2.03-2.03Z\"/>\n  <path class=\"f\" d=\"M43.88,61.83c-.77-.81-.74-2.1.08-2.87.78-.74,2.01-.74,2.79,0,1.98,1.98,5.18,1.98,7.16,0h0c.79-.79,2.08-.79,2.87,0s.79,2.08,0,2.87h0c-3.56,3.56-9.33,3.56-12.89,0h0s0,0,0,0Z\"/>\n  <path class=\"i\" d=\"M41.21,50.31c-1.12,0-2.03.9-2.03,2.02,0,0,0,0,0,0v4.05c0,1.12.91,2.03,2.03,2.03s2.03-.91,2.03-2.03v-4.05c0-1.12-.9-2.03-2.02-2.03h0Z\"/>\n</svg>",
    "palette": [
      "#CCCCCC",
      "#4D53E8",
      "#272DCC",
      "#9A9DF2"
    ]
  },
  {
    "id": "css3",
    "slug": "css3",
    "name": "CSS 3",
    "enName": "CSS 3",
    "svgFile": "css3.svg",
    "category": "dev",
    "categoryName": "编程语言与开发",
    "brandColor": "#1572B6",
    "description": "CSS 3（CSS 3）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "CSS 3",
      "CSS 3",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "编程语言与开发",
      "css3"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#1572B6;}\n\t.st1{fill:#1A8DD3;}\n\t.st2{fill:#FFFFFF;}\n\t.st3{fill:#EBEBEB;}\n</style>\n<g id=\"css3\">\n\t<path class=\"st0\" d=\"M17.5,86L10.3,5h79.4l-7.2,81L50,95L17.5,86z\"/>\n\t<path class=\"st1\" d=\"M50,88.1l26.3-7.3l6.2-69.2H50L50,88.1z\"/>\n\t<path class=\"st2\" d=\"M50,41h13.1l0.9-10.2H50v-9.9h24.9l-0.2,2.7l-2.4,27.4H50L50,41z\"/>\n\t<path class=\"st3\" d=\"M50.1,66.8L50.1,66.8l-11.1-3l-0.7-7.9h-10l1.4,15.6L50,77.1h0.1L50.1,66.8L50.1,66.8z\"/>\n\t<path class=\"st2\" d=\"M62.3,50.5l-1.2,13.3l-11.1,3v10.4l20.4-5.6l0.1-1.7l1.7-19.3L62.3,50.5L62.3,50.5z\"/>\n\t<path class=\"st3\" d=\"M50,20.9v9.9H26l-0.2-2.2l-0.5-5l-0.2-2.7L50,20.9z M50,41v9.9H39.1l-0.2-2.2l-0.5-5L38.2,41L50,41L50,41z\"/>\n</g>\n</svg>",
    "palette": [
      "#1572B6",
      "#1A8DD3",
      "#EBEBEB"
    ]
  },
  {
    "id": "deepseek",
    "slug": "deepseek",
    "name": "DeepSeek",
    "enName": "DeepSeek",
    "svgFile": "deepseek.svg",
    "category": "ai",
    "categoryName": "人工智能与大模型",
    "brandColor": "#4D6BFE",
    "description": "DeepSeek（DeepSeek）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "DeepSeek",
      "DeepSeek",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "人工智能与大模型",
      "deepseek"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .d {\n        fill: #4d6bfe;\n        stroke-width: 0px;\n      }\n    </style>\n  </defs>\n  <path id=\"b\" data-name=\"path\" class=\"d\" d=\"M94.06,22.41c-.95-.47-1.37.42-1.92.87-.19.15-.35.34-.51.51-1.4,1.5-3.02,2.47-5.15,2.35-3.11-.17-5.77.81-8.11,3.19-.5-2.94-2.16-4.69-4.68-5.82-1.32-.58-2.66-1.17-3.58-2.44-.65-.9-.82-1.91-1.15-2.9-.2-.6-.41-1.21-1.1-1.32-.75-.12-1.04.51-1.33,1.04-1.18,2.15-1.63,4.51-1.59,6.91.1,5.39,2.38,9.68,6.89,12.74.51.35.65.7.48,1.21-.31,1.05-.67,2.07-1,3.12-.2.67-.51.82-1.23.53-2.48-1.04-4.62-2.57-6.51-4.43-3.21-3.11-6.12-6.54-9.74-9.23-.85-.63-1.7-1.21-2.58-1.77-3.7-3.6.49-6.55,1.45-6.9,1.01-.36.35-1.62-2.92-1.61-3.27.01-6.26,1.11-10.07,2.57-.56.22-1.14.38-1.75.51-3.46-.65-7.05-.8-10.81-.38-7.07.79-12.72,4.14-16.87,9.85-4.98,6.86-6.16,14.66-4.72,22.8,1.51,8.57,5.88,15.68,12.6,21.23,6.96,5.75,14.99,8.57,24.14,8.03,5.56-.32,11.75-1.07,18.73-6.98,1.76.87,3.61,1.22,6.68,1.49,2.36.22,4.63-.12,6.39-.48,2.76-.58,2.56-3.14,1.57-3.61-8.08-3.77-6.31-2.24-7.92-3.47,4.11-4.87,10.3-9.93,12.72-26.3.19-1.3.03-2.12,0-3.18-.01-.64.13-.89.86-.96,2.02-.23,3.99-.78,5.8-1.78,5.24-2.86,7.35-7.56,7.85-13.2.07-.86-.01-1.75-.92-2.21ZM48.43,73.16c-7.83-6.17-11.63-8.19-13.2-8.1-1.47.08-1.2,1.76-.88,2.86.34,1.08.78,1.83,1.4,2.78.43.63.72,1.57-.43,2.26-2.52,1.57-6.91-.53-7.12-.63-5.1-3-9.37-6.98-12.38-12.41-2.9-5.23-4.59-10.84-4.87-16.83-.07-1.45.35-1.96,1.79-2.22,1.89-.35,3.85-.42,5.74-.15,7.99,1.17,14.8,4.75,20.5,10.41,3.26,3.23,5.72,7.09,8.26,10.86,2.7,4,5.6,7.82,9.3,10.94,1.3,1.1,2.35,1.93,3.34,2.55-3,.33-8.02.41-11.45-2.31ZM52.18,48.98c0-.64.51-1.15,1.16-1.15.14,0,.28.03.4.07.16.06.31.15.42.28.21.2.33.5.33.8,0,.64-.51,1.15-1.16,1.15s-1.15-.51-1.15-1.15ZM63.84,54.97c-.75.3-1.49.57-2.21.6-1.11.05-2.33-.4-2.99-.95-1.03-.86-1.76-1.34-2.07-2.85-.13-.64-.06-1.64.06-2.21.27-1.23-.03-2.01-.89-2.73-.71-.58-1.6-.74-2.58-.74-.37,0-.7-.16-.95-.3-.41-.21-.75-.72-.43-1.35.1-.2.6-.7.72-.78,1.33-.76,2.87-.51,4.3.06,1.32.54,2.32,1.53,3.75,2.93,1.47,1.7,1.73,2.17,2.57,3.43.66,1,1.26,2.02,1.67,3.19.25.73-.07,1.32-.94,1.7Z\"/>\n</svg>",
    "palette": [
      "#4D6BFE"
    ]
  },
  {
    "id": "docker",
    "slug": "docker",
    "name": "Docker",
    "enName": "Docker",
    "svgFile": "docker.svg",
    "category": "cloud",
    "categoryName": "云原生与基础设施",
    "brandColor": "#2496ED",
    "description": "Docker（Docker）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Docker",
      "Docker",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "云原生与基础设施",
      "docker"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#099CEC;}\n\t.st1{fill:#FFFFFF;}\n\t.st2{fill:#066DA5;}\n\t.st3{fill:#4D5C64;}\n\t.st4{opacity:5.000000e-02;}\n</style>\n<g id=\"docker\">\n\t<path id=\"path909\" class=\"st0\" d=\"M23,40.6h9.3v8.4H23V40.6z\"/>\n\t<path id=\"path911\" class=\"st0\" d=\"M12.1,40.6h9.3v8.4h-9.3V40.6z\"/>\n\t<path id=\"path913\" class=\"st0\" d=\"M34,40.6h9.3v8.4H34V40.6z\"/>\n\t<path id=\"path915\" class=\"st0\" d=\"M45,40.6h9.3v8.4H45V40.6z\"/>\n\t<path id=\"path917\" class=\"st0\" d=\"M56,40.6h9.3v8.4H56L56,40.6z\"/>\n\t<path id=\"path919\" class=\"st0\" d=\"M23,30.5h9.3v8.4H23V30.5z\"/>\n\t<path id=\"path921\" class=\"st0\" d=\"M34,30.5h9.3v8.4H34V30.5z\"/>\n\t<path id=\"path923\" class=\"st0\" d=\"M45,30.5h9.3v8.4H45V30.5z\"/>\n\t<path id=\"path925\" class=\"st0\" d=\"M45,20.3h9.3v8.4H45V20.3z\"/>\n\t<path id=\"path937\" class=\"st0\" d=\"M92.9,43.2c-1.9-1.3-6.9-1.8-10.6-0.9c-0.2-3.6-2.1-6.7-5.5-9.4l-1.3-0.9l-0.8,1.3\n\t\tc-1.7,2.5-2.4,5.9-2.1,8.9c0.2,1.9,0.8,4,2.1,5.5c-1,0.8-4,2.2-8,2.1H6.4c-1.1,6.4,0.8,30.6,28.7,30.6c20.8,0,37.8-9.3,45.6-28.9\n\t\tc2.6,0,9.4,0.5,12.7-6c0.1-0.1,0.8-1.7,0.8-1.7L92.9,43.2z\"/>\n\t<path class=\"st1\" d=\"M28.7,69.1c-6.9,2.4-14.3,2.7-15.9,2.7c5.2,4.3,14.4,12.4,29.6,7.8C39.6,78.8,33.1,76.3,28.7,69.1z\"/>\n\t<path id=\"path959\" class=\"st2\" d=\"M27.9,67.6c-3.3,1.9-7.2,3-11.2,3c-2.1,0-4.1-0.3-6-0.8l1.2,2c1.5,0.3,3.1,0.5,4.8,0.5\n\t\tc4.4,0,8.5-1.1,12.1-3.2C28.4,68.6,28.2,68.1,27.9,67.6\"/>\n\t<path id=\"path963\" class=\"st1\" d=\"M34.3,66.5c1.6,0,2.9-1.3,2.9-3c0-1.6-1.3-3-2.9-3c-1.6,0-2.9,1.3-2.9,3\n\t\tC31.4,65.2,32.7,66.5,34.3,66.5\"/>\n\t<path id=\"path967\" class=\"st3\" d=\"M34.8,62.7c0-0.3,0.1-0.5,0.3-0.7c-0.2-0.1-0.5-0.2-0.8-0.2c-0.9,0-1.7,0.8-1.7,1.7\n\t\tc0,0.9,0.8,1.7,1.7,1.7c0.9,0,1.7-0.8,1.7-1.7c0,0,0-0.1,0-0.1c-0.1,0.1-0.2,0.1-0.4,0.1C35.2,63.6,34.8,63.2,34.8,62.7\"/>\n\t<path id=\"path981\" class=\"st4\" d=\"M92.7,43.1c-1.9-1.3-7.1-1.9-10.6-0.9l-0.8,1.1C70,66.7,55.9,76.6,36.5,77.1\n\t\tC15.4,77,10.1,65.9,8.6,50.7H5.3c-0.4,6.4,1.2,29.8,29.4,29.8c20.8,0,37.9-9.3,45.8-28.9c2.6,0,9.8,0,12.9-6.4l0.6-1.4L92.7,43.1z\"\n\t\t/>\n\t<path id=\"path993\" class=\"st2\" d=\"M13.7,42.3h0.8v5.1h-0.8V42.3z\"/>\n\t<path id=\"path995\" class=\"st2\" d=\"M16.3,42.3h0.8v5.1h-0.8V42.3z\"/>\n\t<path id=\"path997\" class=\"st2\" d=\"M18.8,42.3h0.8v5.1h-0.8V42.3z\"/>\n\t<path id=\"path999\" class=\"st2\" d=\"M24.7,42.3h0.8v5.1h-0.8V42.3z\"/>\n\t<path id=\"path1001\" class=\"st2\" d=\"M27.3,42.3h0.8v5.1h-0.8V42.3z\"/>\n\t<path id=\"path1003\" class=\"st2\" d=\"M29.8,42.3h0.8v5.1h-0.8V42.3z\"/>\n\t<path id=\"path1005\" class=\"st2\" d=\"M35.7,42.3h0.8v5.1h-0.8V42.3z\"/>\n\t<path id=\"path1007\" class=\"st2\" d=\"M38.2,42.3h0.8v5.1h-0.8V42.3z\"/>\n\t<path id=\"path1009\" class=\"st2\" d=\"M40.8,42.3h0.8v5.1h-0.8V42.3z\"/>\n\t<path id=\"path1011\" class=\"st2\" d=\"M46.7,42.3h0.8v5.1h-0.8V42.3z\"/>\n\t<path id=\"path1013\" class=\"st2\" d=\"M49.2,42.3h0.8v5.1h-0.8V42.3z\"/>\n\t<path id=\"path1015\" class=\"st2\" d=\"M51.8,42.3h0.8v5.1h-0.8V42.3z\"/>\n\t<path id=\"path1017\" class=\"st2\" d=\"M57.7,42.3h0.8v5.1h-0.8V42.3z\"/>\n\t<path id=\"path1019\" class=\"st2\" d=\"M60.2,42.3H61v5.1h-0.8V42.3z\"/>\n\t<path id=\"path1021\" class=\"st2\" d=\"M62.7,42.3h0.8v5.1h-0.8V42.3z\"/>\n\t<path id=\"path1023\" class=\"st2\" d=\"M27.3,32.2h0.8v5.1h-0.8V32.2z\"/>\n\t<path id=\"path1025\" class=\"st2\" d=\"M29.8,32.2h0.8v5.1h-0.8V32.2z\"/>\n\t<path id=\"path1027\" class=\"st2\" d=\"M35.7,32.2h0.8v5.1h-0.8V32.2z\"/>\n\t<path id=\"path1029\" class=\"st2\" d=\"M38.2,32.2h0.8v5.1h-0.8V32.2z\"/>\n\t<path id=\"path1031\" class=\"st2\" d=\"M40.8,32.2h0.8v5.1h-0.8V32.2z\"/>\n\t<path id=\"path1033\" class=\"st2\" d=\"M46.7,32.2h0.8v5.1h-0.8V32.2z\"/>\n\t<path id=\"path1035\" class=\"st2\" d=\"M49.2,32.2h0.8v5.1h-0.8V32.2z\"/>\n\t<path id=\"path1037\" class=\"st2\" d=\"M51.8,32.2h0.8v5.1h-0.8V32.2z\"/>\n\t<path id=\"path1039\" class=\"st2\" d=\"M49.2,22h0.8v5.1h-0.8V22z\"/>\n\t<path id=\"path1041\" class=\"st2\" d=\"M46.7,22h0.8v5.1h-0.8V22z\"/>\n\t<path id=\"path1043\" class=\"st2\" d=\"M51.8,22h0.8v5.1h-0.8V22z\"/>\n\t<path id=\"path1045\" class=\"st2\" d=\"M24.7,32.2h0.8v5.1h-0.8V32.2z\"/>\n\t<path id=\"path1073\" class=\"st2\" d=\"M86.9,50c-1.8,0.6-3.5,0.8-6,0.7c0,0-0.2,0-0.4,0l-0.6,0l-0.2,0.5\n\t\tc-7.4,18.5-23.5,28.4-44.8,28.4c-12.2,0-20.1-4.6-24.5-12.5c-1.7-3-2.8-6.4-3.3-9.9c-0.3-2.4-0.4-4.8-0.2-6.5h3.6v0h11H23h9.3H34\n\t\th9.3H45h9.3H56h11v0c3.3,0,6.5-1.1,8-2.3l0.7-0.5l-0.6-0.7c-1-1.3-1.7-3.1-1.9-5.1c-0.2-3,0.5-6.1,2-8.4l0.4-0.6l0.5,0.4\n\t\tc3.3,2.6,5,5.4,5.1,8.7l0.1,1l1-0.3c3.3-0.9,8.1-0.5,9.9,0.7l0.7,0.4c0,0.1-0.1,0.1-0.1,0.2c-0.1,0.2-0.2,0.4-0.3,0.5\n\t\tc0,0.1-0.1,0.1-0.1,0.3C91.1,47.7,89.2,49.2,86.9,50 M12.1,40.6h9.3V49h-9.3V40.6z M23,40.6h9.3V49H23V40.6z M23,30.5h9.3v8.4H23\n\t\tV30.5z M34,40.6h9.3V49H34V40.6z M34,30.5h9.3v8.4H34V30.5z M45,40.6h9.3V49H45V40.6z M45,30.5h9.3v8.4H45V30.5z M45,20.3h9.3v8.4\n\t\tH45V20.3z M56,40.6h9.3V49H56V40.6z M93.8,46.1c0.1-0.1,0.2-0.4,0.5-0.9c0.1-0.2,0.2-0.4,0.3-0.6c0-0.1,0.1-0.1,0.1-0.3l0.3-0.7\n\t\tl-1.9-1.3c-2-1.4-6.7-1.9-10.3-1.2c-0.5-3.4-2.4-6.4-5.7-9l-2-1.3l-1.3,2c-1.7,2.6-2.5,6.1-2.3,9.5c0.2,1.9,0.8,3.8,1.7,5.2\n\t\tC71.8,48.3,69.5,49,67,49V38.9H56v-8.4v-1.7V18.6H43.3v10.1H34h-1.7h-11v10.1h-11V49H6.1H5.4l-0.1,0.7c-0.3,2-0.3,4.8,0.1,7.7\n\t\tC5.9,61.2,7,64.8,8.8,68c4.7,8.4,13.2,13.3,26,13.3c21.8,0,38.4-10,46.2-28.9c2.6,0,4.4-0.1,6.5-0.8C90.2,50.7,92.3,48.9,93.8,46.1\n\t\t\"/>\n</g>\n</svg>",
    "palette": [
      "#2496ED",
      "#099CEC",
      "#066DA5",
      "#4D5C64"
    ]
  },
  {
    "id": "easychuan",
    "slug": "easychuan",
    "name": "轻松传",
    "enName": "Easychuan",
    "svgFile": "easychuan.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#207BD7",
    "description": "轻松传（Easychuan）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "轻松传",
      "Easychuan",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "easychuan"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #207bd7;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-1\" d=\"M67.67,10h-35.33c-12.33,0-22.33,10-22.33,22.33v35.33c0,12.33,10,22.33,22.33,22.33h35.33c12.33,0,22.33-10,22.33-22.33v-35.33c0-12.33-10-22.33-22.33-22.33ZM74.97,56.19l-18.72,3.13-3.65-31.22,22.37,28.09ZM49.99,21.86l-2.13,36.89-22.33-6.46,24.46-30.43ZM78.49,71.35c-.39,1.12-.85,2.21-1.37,3.27-2.05-1.33-5.26-2.57-7.49-2.34-3.33.34-4.99,5.08-8.86,5.27h0c-4.19-.24-8.11-5.73-12.6-5.27-3.33.34-4.99,5.08-8.86,5.27h0c-4.19-.24-8.11-5.73-12.6-5.27-1.51.15-2.67,1.21-3.86,2.34-.52-1.06-.97-2.15-1.36-3.27-1.09-3.12-1.69-6.47-1.69-9.96h60.36c0,3.49-.6,6.84-1.69,9.96Z\"/>\n</svg>",
    "palette": [
      "#207BD7"
    ]
  },
  {
    "id": "elastic",
    "slug": "elastic",
    "name": "Elastic",
    "enName": "Elastic",
    "svgFile": "elastic.svg",
    "category": "cloud",
    "categoryName": "云原生与基础设施",
    "brandColor": "#FED10A",
    "description": "Elastic（Elastic）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Elastic",
      "Elastic",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "云原生与基础设施",
      "elastic"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#FED10A;}\n\t.st1{fill:#24BBB1;}\n\t.st2{fill:#EF5098;}\n\t.st3{fill:#1BA9F5;}\n\t.st4{fill:#93C83E;}\n\t.st5{fill:#0077CC;}\n</style>\n<g id=\"elastic\">\n\t<path class=\"st0\" d=\"M39.6,43.2l21.4,9.7l21.5-18.9c0.3-1.6,0.5-3.1,0.5-4.7C82.9,16,72.1,5.2,58.8,5.2c-8,0-15.3,3.9-19.8,10.5\n\t\tl-3.6,18.6L39.6,43.2z\"/>\n\t<path class=\"st1\" d=\"M17.5,65.8C17.2,67.4,17,69,17,70.6C17,84,27.9,94.8,41.2,94.8c8,0,15.5-4,20-10.6l3.5-18.5L60,56.6l-21.4-9.8\n\t\tL17.5,65.8z\"/>\n\t<path class=\"st2\" d=\"M17.4,28.9L32,32.3l3.2-16.6c-2-1.5-4.5-2.4-7-2.4c-6.3,0-11.5,5.2-11.5,11.5C16.7,26.3,16.9,27.6,17.4,28.9z\"\n\t\t/>\n\t<path class=\"st3\" d=\"M16.1,32.4C9.6,34.5,5,40.8,5,47.7c0,6.7,4.2,12.7,10.4,15.1l20.5-18.6l-3.8-8L16.1,32.4z\"/>\n\t<path class=\"st4\" d=\"M64.9,84.2c2,1.5,4.5,2.4,7,2.4c6.3,0,11.5-5.2,11.5-11.5c0-1.4-0.2-2.8-0.7-4l-14.6-3.4L64.9,84.2z\"/>\n\t<path class=\"st5\" d=\"M67.8,63.8l16.1,3.8C90.5,65.4,95,59.1,95,52.2c0-6.7-4.2-12.7-10.4-15l-21,18.4L67.8,63.8z\"/>\n</g>\n</svg>",
    "palette": [
      "#FED10A",
      "#24BBB1",
      "#EF5098",
      "#1BA9F5"
    ]
  },
  {
    "id": "elasticsearch",
    "slug": "elasticsearch",
    "name": "Elasticsearch",
    "enName": "Elasticsearch",
    "svgFile": "elasticsearch.svg",
    "category": "cloud",
    "categoryName": "云原生与基础设施",
    "brandColor": "#FEC514",
    "description": "Elasticsearch（Elasticsearch）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Elasticsearch",
      "Elasticsearch",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "云原生与基础设施",
      "elasticsearch"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .l {\n        fill: #fff;\n      }\n\n      .l, .m, .n, .o {\n        fill-rule: evenodd;\n        stroke-width: 0px;\n      }\n\n      .m {\n        fill: #fec514;\n      }\n\n      .n {\n        fill: #00bfb3;\n      }\n\n      .o {\n        fill: #343741;\n      }\n\n      .p {\n        mask: url(#g);\n      }\n\n      .q {\n        mask: url(#c);\n      }\n    </style>\n    <mask id=\"c\" data-name=\"mask\" x=\"14.57\" y=\"5\" width=\"75.48\" height=\"25.31\" maskUnits=\"userSpaceOnUse\">\n      <g id=\"d\" data-name=\"mask-2\">\n        <polygon id=\"e\" data-name=\"path-1\" class=\"l\" points=\"14.57 5 90.05 5 90.05 30.31 14.57 30.31 14.57 5\"/>\n      </g>\n    </mask>\n    <mask id=\"g\" data-name=\"mask-1\" x=\"14.57\" y=\"69.69\" width=\"75.48\" height=\"25.31\" maskUnits=\"userSpaceOnUse\">\n      <g id=\"h\" data-name=\"mask-4\">\n        <polygon id=\"i\" data-name=\"path-3\" class=\"l\" points=\"14.57 69.69 90.05 69.69 90.05 95 14.57 95 14.57 69.69\"/>\n      </g>\n    </mask>\n  </defs>\n  <path id=\"b\" data-name=\"Fill-1\" class=\"o\" d=\"M9.95,50c0,3.89.55,7.65,1.47,11.25h54.78c6.21,0,11.25-5.04,11.25-11.25s-5.04-11.25-11.25-11.25H11.42c-.93,3.6-1.47,7.36-1.47,11.25\"/>\n  <g class=\"q\">\n    <path id=\"f\" data-name=\"Fill-3\" class=\"m\" d=\"M85.67,26.55c1.57-1.45,3.03-3,4.38-4.67-8.25-10.28-20.9-16.88-35.1-16.88-17.78,0-33.08,10.34-40.38,25.31h61.5c3.56,0,6.98-1.35,9.6-3.77\"/>\n  </g>\n  <g class=\"p\">\n    <path id=\"j\" data-name=\"Fill-6\" class=\"n\" d=\"M76.07,69.69H14.57c7.3,14.97,22.6,25.31,40.38,25.31,14.2,0,26.85-6.6,35.1-16.88-1.34-1.67-2.8-3.23-4.38-4.67-2.62-2.42-6.04-3.76-9.6-3.76\"/>\n  </g>\n</svg>",
    "palette": [
      "#FEC514",
      "#00BFB3",
      "#343741"
    ]
  },
  {
    "id": "esma",
    "slug": "esma",
    "name": "ESMA",
    "enName": "ESMA",
    "svgFile": "esma_1.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#EE8421",
    "description": "ESMA（ESMA）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "ESMA",
      "ESMA",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "esma"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#EE8421;}\n</style>\n<g id=\"esma\">\n\t<path id=\"path16\" class=\"st0\" d=\"M33.1,92.2c-3.5-2.4-7.9-5.8-11.2-8.9c-4.7-4.2-8.5-9.4-11.2-15.1c2.1,6,5.4,11.7,10.3,16.4\n\t\tC24.9,87.7,29,90.2,33.1,92.2L33.1,92.2z M78.4,18.1c-3.7-5.6-10.7-8.9-17.5-11c-20.1-7.9-48.7,7.2-53,33.2c-0.3,1.2-0.7,4-0.6,6.1\n\t\tc1.8-15.9,11.5-29.9,24.6-35.9c12.9-6.2,28.2-5.1,38.7,2.2c0.5,0.4,1.1,0.9,1.6,1.3c-1.8-0.9-3.8-1.7-5.8-2.4\n\t\tc-7.1-3.4-15.5-4.8-23.9-3c-16.5,2.6-31.4,17.6-34,36.3c-0.2,1.2-0.3,2.4-0.4,3.7c-0.5-0.4-0.8-1.2-0.8-2.3C7,47.7,7,49,7.1,50.2\n\t\tc-0.2,6,1.2,12.2,3.7,17.9c-1-3-1.6-6-1.9-9c1.2,5.8,3.6,11.4,7.4,15.9c2.5,2.5,5.2,8.1,8.5,9.8C37.4,95,56.6,98.4,69.5,91\n\t\tc1.8-0.5,3.5-1,5.1-1.9c-2.1,0.7-4.4,1.1-6.2,1.8l-0.6,0c-0.5,0.3-0.8,0.5-1.1,0.6c-9.6,1.2-29.1,3.3-41.2-6.8\n\t\tc-3.4-2.5-6.1-5.7-8.6-9c1.3,0.9,3.3,2,4.5,3.3c6.1,6.1,14.4,11.6,22.6,12.2c-3.7-1.5-7-3.4-10.5-5.5c-1.8-0.8-4.8-1.3-6.1-2.9\n\t\tc-7.6-6.5-14.1-13.1-15.3-23.1c-0.2-1,0.5-1.8,0.1-2.6c1.9,11,8.8,19.2,17.5,25.7c1.2,1.4,2.5,2,3.7,2.9c1.5,0.5,2.9,1.1,4,1.7\n\t\tc12.9,4.8,15.2-0.5,26.8-0.6c-5.2,1.3-14.1,3.8-18.7,4.1c8.1,1.7,23.4-2.5,30.4-7.7c8.7-5.9,7-6.2,11.4-13.8c0.4-0.6,0.8-2,1.1-3.7\n\t\tc2.7-5.3,4.3-11.2,4.3-17.6C92.9,35.9,87.2,25.1,78.4,18.1L78.4,18.1z M14.7,56.2c-0.8-4.9-1-10,0.1-15c-0.1,1-0.2,1.8-0.1,2.2\n\t\tc-0.5,6,0,11,0.5,14.2C15,57.1,14.9,56.7,14.7,56.2c0.2,0.9,0.5,1.9,0.8,2.8c0.5,2.3,0.9,3.2,0.8,2.3c3.9,10.1,12,17.9,21,21.6\n\t\tC28.5,81.8,16.8,69.8,14.7,56.2L14.7,56.2z M40.4,12.8c-7.4,1.5-14.6,5.6-19.9,12.8c3.6-4.5,7.8-6.9,11.9-8.4\n\t\tc-0.4,0.3-0.7,0.5-1.1,0.8c-3.2,1.9-6.3,4.2-9,7.1c-0.7,0.9-1.1,2.1-1.7,2.9l-1.4,2.2c-1.9,1.8-3.1,4-4.3,6.3\n\t\tc-5.4,11.9-4.8,26.8,2.7,39.3C4.1,57.2,9.4,30.7,25.3,18.9c6.6-5.2,14.3-7.8,21.8-8.2C44.8,11.2,42.6,11.9,40.4,12.8z M64.8,86.3\n\t\tc-1.3,0.2,0.7-0.3,6.3-3.6c0.5-0.3,1-0.6,1.6-1c2.2-1.2,4.3-2.5,6.2-4.1C73.3,83,66.5,86.4,64.8,86.3\"/>\n</g>\n</svg>",
    "palette": [
      "#EE8421"
    ]
  },
  {
    "id": "exttorrents",
    "slug": "exttorrents",
    "name": "EXT Torrents",
    "enName": "EXT Torrents",
    "svgFile": "exttorrents.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#188FF3",
    "description": "EXT Torrents（EXT Torrents）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "EXT Torrents",
      "EXT Torrents",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "exttorrents"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #188ff3;\n      }\n\n      .cls-2 {\n        fill: #136cb7;\n      }\n    </style>\n  </defs>\n  <polygon class=\"cls-1\" points=\"13.94 61.11 13.94 51.89 27.63 51.89 27.63 45.12 13.94 45.12 13.94 38.86 29.28 38.86 29.28 32.1 5 32.1 5 67.9 29.8 67.9 29.8 61.11 13.94 61.11\"/>\n  <path class=\"cls-2\" d=\"M48.51,56.01c.82,1.26,1.69,2.58,2.62,3.95l5.4,8.01h9.42l-12.59-18.25,12.09-17.69h-9.51l-4.97,7.44c-.92,1.38-1.74,2.64-2.46,3.76l-1.68,5.22,1.67,7.58Z\"/>\n  <path class=\"cls-1\" d=\"M48.51,56.01c-.84,1.3-1.72,2.61-2.62,3.95l-5.4,8.01h-9.42l12.59-18.25-12.09-17.69h9.51l4.97,7.41c1.02,1.54,1.85,2.8,2.48,3.78v12.8Z\"/>\n  <polygon class=\"cls-1\" points=\"65.63 32.03 65.63 38.77 75.85 38.77 75.85 67.9 84.78 67.9 84.78 38.77 95 38.77 95 32.03 65.63 32.03\"/>\n</svg>",
    "palette": [
      "#188FF3",
      "#136CB7"
    ]
  },
  {
    "id": "flink",
    "slug": "flink",
    "name": "Flink",
    "enName": "Flink",
    "svgFile": "flink.svg",
    "category": "cloud",
    "categoryName": "云原生与基础设施",
    "brandColor": "#FAA100",
    "description": "Flink（Flink）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Flink",
      "Flink",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "云原生与基础设施",
      "flink"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n    <defs>\n        <style>.cls-1{fill:none;}.cls-2{fill:#e65270;}.cls-3{fill:#430a1d;}.cls-13,.cls-14,.cls-25,.cls-26,.cls-27,.cls-29,.cls-3,.cls-34,.cls-35,.cls-6,.cls-8,.cls-9{isolation:isolate;}.cls-13,.cls-3,.cls-6,.cls-8{opacity:0.2;}.cls-35,.cls-4,.cls-6{fill:#2b2b2b;}.cls-5{fill:url(#unname_9);}.cls-7{fill:url(#unname_9-2);}.cls-11,.cls-14,.cls-8{fill:#fff;}.cls-13,.cls-34,.cls-39,.cls-9{fill:#8b4fba;}.cls-9{opacity:0.6;}.cls-10{fill:#f9e0e7;}.cls-12{fill:url(#unname_4);}.cls-14,.cls-29{opacity:0.3;}.cls-15{fill:url(#unname_7);}.cls-16{fill:url(#unname_7-2);}.cls-17{fill:#e65271;}.cls-18{fill:url(#unname_7-3);}.cls-19{fill:url(#unname_3);}.cls-20,.cls-29{fill:#f6e8a0;}.cls-21{fill:#f8d285;}.cls-22{fill:url(#unname_7-4);}.cls-23{fill:url(#unname_4-2);}.cls-24{fill:url(#unname_4-3);}.cls-25,.cls-26,.cls-27{opacity:0.7;}.cls-25{fill:url(#unname_6);}.cls-26{fill:url(#unname_6-2);}.cls-27{fill:url(#unname_6-3);}.cls-28{fill:url(#unname_5);}.cls-30{fill:url(#unname_4-4);}.cls-31{fill:url(#unname_4-5);}.cls-32{fill:url(#unname_4-6);}.cls-33{fill:url(#unname_4-7);}.cls-34,.cls-35{opacity:0.4;}.cls-36{fill:#0d0d0d;}.cls-37{fill:url(#unname_4-8);}.cls-38{clip-path:url(#clip-path);}</style>\n        <linearGradient id=\"unname_9\" x1=\"43544.67022\" y1=\"43.01877\" x2=\"43568.39609\" y2=\"153.73461\" gradientTransform=\"matrix(-1, 0, 0, 1, 43574.80747, -50.955)\" gradientUnits=\"userSpaceOnUse\">\n            <stop offset=\"0.3836\" stop-color=\"#faa100\" />\n            <stop offset=\"0.6584\" stop-color=\"#bf73f2\" />\n            <stop offset=\"0.6649\" stop-color=\"#c370e6\" />\n            <stop offset=\"0.6852\" stop-color=\"#cc68c7\" />\n            <stop offset=\"0.7081\" stop-color=\"#d461ab\" />\n            <stop offset=\"0.7341\" stop-color=\"#db5b95\" />\n            <stop offset=\"0.7643\" stop-color=\"#e05784\" />\n            <stop offset=\"0.8017\" stop-color=\"#e35479\" />\n            <stop offset=\"0.8543\" stop-color=\"#e55272\" />\n            <stop offset=\"1\" stop-color=\"#e65270\" />\n        </linearGradient>\n        <linearGradient id=\"unname_9-2\" x1=\"43530.07039\" y1=\"40.3497\" x2=\"43555.70565\" y2=\"159.97746\" xlink:href=\"#unname_9\" />\n        <linearGradient id=\"unname_4\" x1=\"43524.81187\" y1=\"48.53751\" x2=\"43526.32715\" y2=\"119.02308\" gradientTransform=\"matrix(-1, 0, 0, 1, 43574.80747, -50.955)\" gradientUnits=\"userSpaceOnUse\">\n            <stop offset=\"0\" stop-color=\"#faa7b5\" />\n            <stop offset=\"0.3836\" stop-color=\"#faa100\" />\n            <stop offset=\"0.7317\" stop-color=\"#bf73f2\" />\n        </linearGradient>\n        <linearGradient id=\"unname_7\" x1=\"43543.79755\" y1=\"55.24425\" x2=\"43526.57312\" y2=\"84.91678\" gradientTransform=\"matrix(-1, 0, 0, 1, 43574.80747, -50.955)\" gradientUnits=\"userSpaceOnUse\">\n            <stop offset=\"0\" stop-color=\"#f6e8a0\" />\n            <stop offset=\"1\" stop-color=\"#e65271\" />\n        </linearGradient>\n        <linearGradient id=\"unname_7-2\" x1=\"43540.94818\" y1=\"73.1654\" x2=\"43526.10778\" y2=\"98.73013\" xlink:href=\"#unname_7\" />\n        <linearGradient id=\"unname_7-3\" x1=\"43506.77795\" y1=\"54.736\" x2=\"43508.46838\" y2=\"84.23282\" xlink:href=\"#unname_7\" />\n        <linearGradient id=\"unname_3\" x1=\"43508.63978\" y1=\"84.29243\" x2=\"43518.45656\" y2=\"40.79851\" gradientTransform=\"matrix(-1, 0, 0, 1, 43574.80747, -50.955)\" gradientUnits=\"userSpaceOnUse\">\n            <stop offset=\"0\" stop-color=\"#e65271\" />\n            <stop offset=\"0.3836\" stop-color=\"#faa100\" />\n        </linearGradient>\n        <linearGradient id=\"unname_7-4\" x1=\"43543.71328\" y1=\"61.69225\" x2=\"43506.33246\" y2=\"93.53432\" xlink:href=\"#unname_7\" />\n        <linearGradient id=\"unname_4-2\" x1=\"43510.33939\" y1=\"83.65557\" x2=\"43546.98515\" y2=\"93.6215\" xlink:href=\"#unname_4\" />\n        <linearGradient id=\"unname_4-3\" x1=\"43412.23845\" y1=\"40.14719\" x2=\"43584.79191\" y2=\"132.66459\" xlink:href=\"#unname_4\" />\n        <radialGradient id=\"unname_6\" cx=\"107201.96728\" cy=\"-17348.21551\" r=\"14.87702\" gradientTransform=\"matrix(-0.40842, -0.11636, -0.23859, 0.74079, 39711.03792, 25371.74965)\" gradientUnits=\"userSpaceOnUse\">\n            <stop offset=\"0.0091\" stop-color=\"#fff\" />\n            <stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\" />\n        </radialGradient>\n        <radialGradient id=\"unname_6-2\" cx=\"93256.48183\" cy=\"-51894.93476\" r=\"23.25573\" gradientTransform=\"matrix(-0.42679, 0, 0, 0.40144, 39834.40213, 20871.68718)\" xlink:href=\"#unname_6\" />\n        <radialGradient id=\"unname_6-3\" cx=\"93256.49745\" cy=\"-51894.93085\" r=\"23.24603\" gradientTransform=\"matrix(-0.42679, 0, 0, 0.40144, 39834.40213, 20871.68718)\" xlink:href=\"#unname_6\" />\n        <linearGradient id=\"unname_5\" x1=\"43482.75457\" y1=\"118.95771\" x2=\"43492.15249\" y2=\"140.14336\" gradientTransform=\"matrix(-1, 0, 0, 1, 43574.80747, -50.955)\" gradientUnits=\"userSpaceOnUse\">\n            <stop offset=\"0.0041\" stop-color=\"#faa7b5\" />\n            <stop offset=\"0.3836\" stop-color=\"#faa100\" />\n        </linearGradient>\n        <linearGradient id=\"unname_4-4\" x1=\"43548.15978\" y1=\"58.89093\" x2=\"43555.75693\" y2=\"116.62655\" xlink:href=\"#unname_4\" />\n        <linearGradient id=\"unname_4-5\" x1=\"43555.01477\" y1=\"58.16282\" x2=\"43562.59059\" y2=\"115.73626\" xlink:href=\"#unname_4\" />\n        <linearGradient id=\"unname_4-6\" x1=\"43566.30291\" y1=\"82.67596\" x2=\"43562.89457\" y2=\"122.8044\" xlink:href=\"#unname_4\" />\n        <linearGradient id=\"unname_4-7\" x1=\"43502.08564\" y1=\"48.99973\" x2=\"43503.60015\" y2=\"119.45507\" xlink:href=\"#unname_4\" />\n        <linearGradient id=\"unname_4-8\" x1=\"43486.98267\" y1=\"102.83035\" x2=\"43490.79664\" y2=\"109.12371\" xlink:href=\"#unname_4\" />\n        <clipPath id=\"clip-path\">\n            <rect class=\"cls-1\" x=\"84.29231\" y=\"53.71294\" width=\"1.07675\" height=\"1.18158\" />\n        </clipPath>\n    </defs>\n    <path class=\"cls-2\"\n    d=\"M62.58771,91.95668c-1.20679-.01426-2.4118-.01761-3.6177-.01761l-3.112.00251s-8.90154-.00336-13.15609-.00336c-.66806,0-1.33791.00252-2.00686.0042q-1.00478.00252-2.00864.00419c-.41922,0-.83664-.00083-1.255-.00335a30.85541,30.85541,0,0,1-7.1917-.85237,30.73844,30.73844,0,0,1-20.07931-14.794A27.15092,27.15092,0,0,1,6.59719,64.15475a27.56264,27.56264,0,0,1,.31664-5.96325c.03835-.23826.08473-.47653.13111-.71647l.10258-.54531.17392.16108a.50911.50911,0,0,1,.14182.24161c.08652.26679.16769.53609.24974.80372.16947.5579.34608,1.1351.553,1.6888A38.698,38.698,0,0,0,15.30875,71.488a1.50215,1.50215,0,0,1,.27917.47485,18.366,18.366,0,0,0,5.6424,8.12941,25.26942,25.26942,0,0,0,9.20124,4.84158,28.05546,28.05546,0,0,1-6.24625-3.47577,19.22467,19.22467,0,0,1-6.58517-8.29721,1.4753,1.4753,0,0,1-.06333-1.14768,4.41566,4.41566,0,0,0,.14093-.45387c.02854-.10571.05619-.21142.091-.31628a11.28572,11.28572,0,0,1,3.23416-5.13186,13.177,13.177,0,0,1,5.36679-2.73245,42.96912,42.96912,0,0,1,6.36577-1.089l.90174-.10906c1.17825-.14514,2.37256-.31629,3.52673-.48408l.69482-.10067c.25866-.03691.51554-.08977.78134-.1443l.64844-.12752-.17036.27266a.30729.30729,0,0,1-.04282.06292,16.75766,16.75766,0,0,0-2.72487,3.80715.57034.57034,0,0,1-.31575.26175c-.15519.04782-.3095.09481-.4638.14346a13.019,13.019,0,0,1-1.51362.40773c-.55479.104-1.123.17954-1.67328.25169-.44061.05872-.88123.11661-1.31917.19212a7.48753,7.48753,0,0,0-3.47767,1.37252c.18909-.04279.38442-.06964.57619-.09564a4.57062,4.57062,0,0,0,.79293-.156,14.799,14.799,0,0,1,4.69427-.651l.24885.00084c.33091.00335.66093.01761.9963.03271l.64755.02517-.04817.15018a17.81893,17.81893,0,0,0,.10614,11.877,19.45216,19.45216,0,0,1-.32823-7.3299,15.20534,15.20534,0,0,1,4.95561-9.11351,24.181,24.181,0,0,1,7.0802-4.30632A45.91106,45.91106,0,0,1,54.96967,56.272l.47005-.10654c1.77317-.401,3.607-.81546,5.38374-1.30625a17.4289,17.4289,0,0,0,6.88219-3.59406,7.37045,7.37045,0,0,0,.8634-.83895,15.83657,15.83657,0,0,1,6.47368-4.80466.499.499,0,0,0,.20961-.1854,8.29665,8.29665,0,0,1,3.046-2.87257,1.57689,1.57689,0,0,1,1.799.13256,3.16217,3.16217,0,0,1,.33447.27685A4.992,4.992,0,0,1,81.512,44.53257a.17288.17288,0,0,0,.16679.11493c.30951.03859.62882.078.94546.13675a11.18273,11.18273,0,0,1,9.42065,9.79305c.01695.13507.02854.27182.04013.40773a4.02873,4.02873,0,0,0,.15788.95389,7.78658,7.78658,0,0,0,.51108,1.10825c.08295.15856.16768.32048.24617.4824.0669.13926.13736.27685.20693.41444.165.32635.33359.65941.47362,1.00086a2.321,2.321,0,0,1,.07492,1.60072c-.07135.23239-.2212.26678-.30415.26678a.39649.39649,0,0,1-.19979-.05956c-.14271-.08641-.27561-.182-.40851-.281-.06243-.04866-.12665-.09312-.19087-.13843-.07136-.052-.14182-.10319-.21139-.15772a3.818,3.818,0,0,0-.49681-.33138.41457.41457,0,0,0-.19088-.05118.3562.3562,0,0,0-.1882.05453l.24439.20554c.43616.36411.87143.72905,1.29956,1.099a.43829.43829,0,0,1,.14182.33558,2.777,2.777,0,0,1-3.24309,2.69806.47667.47667,0,0,1-.31307.46561,9.23519,9.23519,0,0,1-4.26793,1.08644l-.22476-.00168a6.32989,6.32989,0,0,0-3.00494.823,4.55557,4.55557,0,0,1-.99808.39934,13.563,13.563,0,0,1-2.68741.3532,8.78943,8.78943,0,0,0,1.14079.06963c.25777,0,.52357-.01006.81077-.02768l.16411-.01594c.12131-.01091.24439-.021.36213-.021a1.09125,1.09125,0,0,1,.3978.06124c.75012.2886,1.48329.6376,2.17009.96815a.735.735,0,0,0,.322.09228.44748.44748,0,0,0,.14895-.02685l.20068-.07047c.37551-.13339.7635-.271,1.13366-.42534a6.09438,6.09438,0,0,1,2.38861-.542,4.78532,4.78532,0,0,1,.60027.03944,4.35034,4.35034,0,0,1,1.65366.4891,1.13651,1.13651,0,0,1,.65557.89264.21432.21432,0,0,0,.06155.07383c.06511.05621.13289.1099.20247.1636s.14092.1099.20782.16946a1.52241,1.52241,0,0,1,.55211,1.36246c-.01606.15185-.05173.50756-.37551.50756a.8913.8913,0,0,1-.37283-.1099,1.06218,1.06218,0,0,0-.18463-.07383c.15787.09061.31129.18205.462.27853a1.10746,1.10746,0,0,1,.51554,1.042,2.33266,2.33266,0,0,1-2.31994,1.95978,2.0468,2.0468,0,0,1-.40226-.04194,1.45756,1.45756,0,0,1-1.02216-.6225.13758.13758,0,0,0-.04371-.03188l-.19622.00839a4.02955,4.02955,0,0,0-.69393.06543l-.06512.01427a5.48091,5.48091,0,0,1-1.164.16359,2.53386,2.53386,0,0,1-.45222-.03943c-.17749-.031-.3532-.07215-.53338-.1141l-.13022-.02936a5.319,5.319,0,0,1-.98916,1.75676,8.362,8.362,0,0,1-4.10916,2.59822,13.734,13.734,0,0,1-4.069.59146,17.706,17.706,0,0,1-2.33955-.16024,7.80286,7.80286,0,0,1-6.56377-4.80634,10.89257,10.89257,0,0,1-.46738-1.43124c-.06333-.22987-.12844-.46478-.19979-.69381a14.38541,14.38541,0,0,0-1.444-3.23751,9.88068,9.88068,0,0,0-4.102-3.88014,9.72589,9.72589,0,0,0-4.35623-1,12.18074,12.18074,0,0,0-2.01935.1745c-.14.02349-.27917.052-.421.08054.48789.021.9517.04614,1.42.08893a13.9399,13.9399,0,0,1,5.869,1.86162,9.00113,9.00113,0,0,1,4.40349,5.32314,18.34413,18.34413,0,0,0,1.45743,3.60664,8.85241,8.85241,0,0,0,1.47883,2.136,7.95985,7.95985,0,0,0,3.78271,2.016c.45043.12.89819.25,1.34326.38423a.79407.79407,0,0,1,.52357.49247,3.21685,3.21685,0,0,1,.19,1.90441A5.51866,5.51866,0,0,1,72.655,83.98a10.2166,10.2166,0,0,1-2.10676,1.61329,10.96,10.96,0,0,0-1.032.73409.96759.96759,0,0,0-.39513.80371c.02319.495.06243.51344.16055.51344a1.67735,1.67735,0,0,0,.4201-.09313c.10257-.03188.20425-.07047.305-.11242l.61187-.24833c.34964-.14178.69839-.2844,1.0507-.422a6.15569,6.15569,0,0,1,2.24323-.453,5.2615,5.2615,0,0,1,1.15149.12836,3.351,3.351,0,0,1,2.64549,2.25342.93355.93355,0,0,1-.04906.82133.65122.65122,0,0,1-.48165.27769.68919.68919,0,0,1-.43526-.25839.4098.4098,0,0,1-.09455-.23407c-.00535-.02517-.00981-.052-.01605-.07551a1.55014,1.55014,0,0,0-.53873-.88593,2.70156,2.70156,0,0,1,.61454,1.87086,1.22639,1.22639,0,0,1-1.312,1.14852c-.03033,0-.05976-.00084-.09187-.00251a.45776.45776,0,0,1-.48611-.39095,4.24452,4.24452,0,0,1-.02051-.4866c0-.06627,0-.13339-.00179-.19883-.00178-.08725-.00089-.172,0-.25923a3.73731,3.73731,0,0,0-.02408-.53441.89458.89458,0,0,0-.70017-.7475.34573.34573,0,0,0-.08741-.0193.747.747,0,0,1,.30683.29028,3.302,3.302,0,0,1,.35142.76428,1.29037,1.29037,0,0,1-.51822,1.55457,2.33845,2.33845,0,0,1-.92137.27182,2.71692,2.71692,0,0,1-.36748.02182A6.15653,6.15653,0,0,1,71.5044,91.429l-.21853-.04949a4.3205,4.3205,0,0,0-2.01756-.02769l-.13825.02349a37.01511,37.01511,0,0,1-6.207.568Z\" />\n    <path class=\"cls-3\" d=\"M80.9768,67.15651s-3.33139,3.73835-8.989,1.59652c-5.18216-1.964-3.293-7.36933-3.293-7.36933s.9187,3.35244,3.59986,4.62261A17.38415,17.38415,0,0,0,80.9768,67.15651Z\" />\n    <path class=\"cls-3\" d=\"M64.56246,68.75722a3.934,3.934,0,0,1,.96151,2.2551,10.75007,10.75007,0,0,0,2.04789,4.35246,8.81068,8.81068,0,0,0,3.94147,2.77105c1.41016.50841,3.22347.35823,2.95321,2.33312l-.47273,1.66279c-3.60342,0-6.97941-1.547-8.35478-4.9112-1.2059-2.95143.215-6.5178-3.4402-11.50787C62.49138,66.04993,64.18874,68.39815,64.56246,68.75722Z\" />\n    <path class=\"cls-4\" d=\"M63.13536,67.29074c.0553.20974.10525.42283.15609.63508A.72.72,0,0,1,63.13536,67.29074Z\" />\n    <path class=\"cls-5\" d=\"M21.14648,80.18707C7.55245,78.92361,5.95232,66.19591,5.95232,66.19591A32.223,32.223,0,0,1,6.937,54.50935C8.04391,65.03816,17.02394,72.32779,17.02394,72.32779S18.99691,78.32711,21.14648,80.18707Z\" />\n    <path class=\"cls-6\" d=\"M17.75622,75.33962s-2.85063.255-6.65474-4.0882c3.66764,6.2594,8.42078,6.38692,8.42078,6.38692Z\" />\n    <path class=\"cls-7\" d=\"M25.104,82.64854c-.71266-11.77045,6.63424-6.3089,10.42676-12.55068A19.80408,19.80408,0,0,1,39.796,61.18151S17.04624,57.16966,16.68858,72.77327c.792,3.37845,4.27416,6.64532,6.45406,8.413-.42635-.90438-5.85736-14.961,12.22936-13.815-6.24267-.5-15.2566,5.63438-10.96013,14.82423C24.84267,82.49082,25.104,82.64854,25.104,82.64854Z\" />\n    <path class=\"cls-8\" d=\"M31.25393,65.67408c-4.7023,1.6628-12.68782,1.65525-10.41517,12.94163-.36391.25672-2.18168-2.39436-1.72768-2.1368C17.02038,66.388,26.4107,66.9711,31.25393,65.67408Z\" />\n    <path class=\"cls-9\" d=\"M37.2085,61.63119c4.573-1.70139.85983,3.12257.2105,3.8944-1.50113,1.78528-5.299,1.20473-7.32281,1.80039-1.164.34229-5.82971.98576-7.37544,5.14108a11.96152,11.96152,0,0,0,.51822,8.512c-.363.2584-2.76858-2.21985-2.31369-1.96481C17.065,62.79733,35.273,68.618,37.2085,61.63119Z\" />\n    <path class=\"cls-10\" d=\"M82.67237,55.00936A2.71179,2.71179,0,0,1,83.278,54.032c.06244.02768.12933.031.18017.06124a3.53939,3.53939,0,0,1,1.71074-.23574,3.72961,3.72961,0,0,1,1.14792.031c.47094.172.41743.63844.61455.99164.36926.65941,1.50737.6678,1.51183,1.59987a5.82046,5.82046,0,0,1,.00089,1.46313c-.08919.3188-.46827.22148-.79471.22148-.98916,0-1.97565.026-2.96659.026l-1.37-.9606c-.36569.1099-.652-.61159-.70195-.85657A2.6745,2.6745,0,0,1,82.67237,55.00936Z\" />\n    <path class=\"cls-11\" d=\"M87.24356,56.28624a1.55554,1.55554,0,0,0,.51821-.46561c.07493-.10655.05352-.1745.21407-.17031.41832.01091.42189.542.40048.8163-.025.35068-.17571.67284-.23012,1.01764-.13557-.03188-.2105-.19212-.363-.23239a1.54067,1.54067,0,0,0-.42188-.01258c-.18553.00755-.4424.125-.61009.05789Z\" />\n    <path class=\"cls-12\"\n    d=\"M33.06188,39.03577c.06244-.06795.07849-.08809.09812-.10738a10.63166,10.63166,0,0,0,3.29482-5.855,5.51337,5.51337,0,0,0-.79829-4.04038.6844.6844,0,0,0-.05887-.07047c-.14092.41444-.26936.82133-.41921,1.22151a8.79283,8.79283,0,0,1-1.52253,2.75847C33.37317,33.268,21.514,39.44686,22.735,53.131c.008.08473.02319.16527.03568.26007.21942-.19212.41119-.391.63149-.55454A7.74977,7.74977,0,0,1,26.05393,51.636c1.74017-.45639,3.49193-.87586,5.24548-1.2794a51.54433,51.54433,0,0,0,5.92693-1.5789,15.07239,15.07239,0,0,0,3.0656-1.52689,16.42287,16.42287,0,0,0,3.75238-3.31888,5.80217,5.80217,0,0,0,1.1952-2.19637,5.08446,5.08446,0,0,1-.18285,2.516,6.12626,6.12626,0,0,1-1.35932,2.2207,2.38621,2.38621,0,0,0,.43884-.13759,12.33373,12.33373,0,0,0,4.309-3.56469,6.27771,6.27771,0,0,0,1.26031-3.40782.48412.48412,0,0,1,.01516-.06292,6.60272,6.60272,0,0,1-1.54037,6.01527c.65111-.21645,1.23979-.43374,1.84274-.60237a1.86451,1.86451,0,0,0,1.10333-.82552,18.97518,18.97518,0,0,0,2.7543-5.76946,8.93591,8.93591,0,0,0,.05352-4.83654A8.0325,8.0325,0,0,0,50.634,28.93315a15.63,15.63,0,0,0-3.61235-1.823c-.0776-.02852-.1552-.05453-.231-.08641-.01249-.0042-.01874-.01762-.06779-.068.44418.11494.84288.21226,1.23622.32216a17.05622,17.05622,0,0,1,5.15719,2.2551,7.40012,7.40012,0,0,1,2.98889,3.71822,7.502,7.502,0,0,1,.09276,4.2434,16.3923,16.3923,0,0,1-2.773,5.65955c-.03835.05454-.07581.10823-.11238.16192a.28581.28581,0,0,0-.0116.052.97219.97219,0,0,0,.13022-.0495,20.38477,20.38477,0,0,0,6.79033-5.027,16.69922,16.69922,0,0,0,3.7283-7.07906,9.567,9.567,0,0,0-2.37523-8.91886,17.37533,17.37533,0,0,0-5.23835-3.92712,25.3898,25.3898,0,0,0-8.18532-2.568,15.59746,15.59746,0,0,0-4.92974.02853,7.285,7.285,0,0,0-2.48851.92787c.12666-.10151.24707-.2089.38-.30034a7.49284,7.49284,0,0,1,3.021-1.1804,18.234,18.234,0,0,1,5.42477-.13927,25.475,25.475,0,0,1,8.01941,2.21986c.248.11745.49324.23742.76707.37,0-.21645-.01338-.40522.00357-.5923a.46469.46469,0,0,1,.41921-.48072c.23012-.02685.36569.05453.41029.26762.03657.18038.04638.36579.074.547a1.90321,1.90321,0,0,0,.56727,1.0663.55432.55432,0,0,0,.10258.08138c.01694.01258.041.01175.10524.02349,0-.14849.0009-.28524,0-.42115-.00446-.276-.016-.55287-.00981-.82888.00268-.068.05352-.177.10347-.19044a.288.288,0,0,1,.23636.06627,1.51427,1.51427,0,0,1,.29167.46646c.11506.35907.16679.73492.28631,1.09147a2.13129,2.13129,0,0,0,.35945.65019c.17125.20973.34429.16359.4094-.09313.06065-.23994.08295-.4891.1213-.73408a1.43709,1.43709,0,0,1,.04371-.25084.93965.93965,0,0,1,.11416-.18709c.05887.05118.14539.08893.17126.15269a1.36959,1.36959,0,0,1,.12576.44632c.01873.33223-.01427.667.0116.99751a1.2166,1.2166,0,0,0,.16768.5168c.10168.1703.2649.15017.3211-.04027.08116-.27182.1213-.55287.18017-.83057.04014-.18792.08206-.375.13111-.60488a.82348.82348,0,0,1,.31664.60405c.06065.5428.09009,1.08811.14093,1.63175a2.188,2.188,0,0,0,.44418,1.11413c.4647.6334.87588,1.30372,1.29153,1.96817.21406.34061.41207.37166.61187.021.22655-.3985.39513-.82384.5869-1.2408.08384-.18205.1543-.36746.2426-.547a1.89862,1.89862,0,0,1,.17393-.25168.50866.50866,0,0,1,.23815.55958c-.06511.30286-.18374.59733-.26758.89684a9.505,9.505,0,0,0-.24083.98744.78017.78017,0,0,0,.10882.42535c.09187.18876.23815.21141.39513.06376.15966-.14934.28364-.33139.43883-.48324a1.89866,1.89866,0,0,1,.31575-.2089c.05976.12249.18106.25.17036.36746a2.52245,2.52245,0,0,1-.18285.7366c-.198.474-.4647.92536-.63506,1.40608a4.8862,4.8862,0,0,0-.18641,1.1007.3252.3252,0,0,0,.14538.27685.3965.3965,0,0,0,.30683-.1208c.32377-.33391.62792-.6871.94545-1.03023a2.32681,2.32681,0,0,1,.272-.21981c.03121.0151.06065.02685.09187.04279a2.53677,2.53677,0,0,1-.09723.58391,5.34141,5.34141,0,0,1-.46737.86663c-.2881.43374-.61722.84063-.91245,1.26849a7.73413,7.73413,0,0,0-1.13366,2.57474c-.16322.66109-.39513,1.30792-.59849,1.9581a.98565.98565,0,0,0-.058.24833c.17749-.266.35053-.53777.53427-.80287a4.61084,4.61084,0,0,1,2.38058-1.90442,50.3037,50.3037,0,0,0,5.11081-1.92874,10.08468,10.08468,0,0,0,1.33969-.78526,1.2991,1.2991,0,0,0,.57619-1.50088c-.11238-.43122-.22477-.8616-.34161-1.31044-.27829.4178-.52357.8205-.80453,1.198A2.66054,2.66054,0,0,1,73.2,28.32323a1.5188,1.5188,0,0,1,.08295-.1485,9.16334,9.16334,0,0,0,1.46457-3.11082.88748.88748,0,0,0-.02587-.375,10.51155,10.51155,0,0,1-.03835-2.42037,2.39867,2.39867,0,0,0-.01517-.48659.27481.27481,0,0,0-.14092-.1938c-.04549-.01929-.16412.03944-.20426.09061a3.90285,3.90285,0,0,0-.46291.67787c-.44865.98073-.87856,1.96985-1.30669,2.95646a12.51676,12.51676,0,0,1-2.05057,3.45731,4.75952,4.75952,0,0,1-1.46456,1.15355,2.40935,2.40935,0,0,1-.35232.13256A4.24822,4.24822,0,0,0,69.824,26.95323c.05262-1.44467.02229-2.8927.03746-4.339a15.11354,15.11354,0,0,1,.64933-4.62093.29579.29579,0,0,0-.04727-.20638c-.14-.25672-.31753-.49666-.43349-.76177-.24349-.55622-.44686-1.1267-.685-1.68628-.13915-.32887-.18642-.3532-.561-.328a.967.967,0,0,1-.858-.45974c-.16322-.20387-.23012-.19884-.3425.04027-.1222.26007-.21853.5277-.35053.78358-.04549.08725-.16144.1443-.24529.21477-.06422-.08893-.17125-.17618-.182-.271-.03479-.30957-.02587-.62166-.04906-.93207a1.57354,1.57354,0,0,0-.0883-.45471.29829.29829,0,0,0-.21674-.14765c-.05708-.0042-.15609.08725-.18017.156-.08117.22065-.12933.45052-.20337.67284-.05975.1787-.14449.198-.25777.052a10.0939,10.0939,0,0,0-3.10216-2.47238c-.347-.19631-.68857-.40185-1.03375-.59985-.02408.00755-.04817.01594-.07047.02182.04371.35991.0892.719.1329,1.07805-.03121.01594-.06243.02936-.09276.04446a2.5299,2.5299,0,0,1-.32466-.26175c-.22923-.2542-.43616-.52434-.66807-.77771a3.14744,3.14744,0,0,0-1.5921-.98912c.17571.56629.34339,1.10238.50929,1.64015-.02586.01258-.05441.02265-.08027.03356a1.96873,1.96873,0,0,1-.17215-.20219c-.13468-.20554-.26758-.41024-.39067-.62166a3.15165,3.15165,0,0,0-2.41893-1.56716c-.72961-.099-1.46724-.16443-2.2022-.21141a4.389,4.389,0,0,1-1.55018-.33223c-.34608-.14681-.71712-.24748-1.081-.36158a.63747.63747,0,0,0-.21318.00839.59833.59833,0,0,0,.02052.21812c.17125.31545.35766.62334.52981.93878a3.39534,3.39534,0,0,1,.1543.35823c-.01694.01762-.033.03356-.04905.05118A2.77,2.77,0,0,1,51.789,10.556c-.47451-.21645-.95616-.42031-1.41462-.66361a3.675,3.675,0,0,0-1.48775-.30873,13.1544,13.1544,0,0,0-4.67643.41024,6.96871,6.96871,0,0,0-2.54648,1.27605c.09543-.00923.19355-.00923.28631-.02517a12.648,12.648,0,0,1,2.7989-.31712,4.05171,4.05171,0,0,1,1.84631.42534,1.072,1.072,0,0,1,.2212.22736.99677.99677,0,0,1-.38353.10738c-.29523-.03272-.58422-.13591-.88124-.15856a8.2087,8.2087,0,0,0-2.76054.35991,19.40307,19.40307,0,0,0-5.9974,2.75679c-.44775.2995-.91245.5772-1.37715.85573a7.02223,7.02223,0,0,0-2.22,2.09066,1.63691,1.63691,0,0,0-.17393.32048.52474.52474,0,0,0,.281.724,3.229,3.229,0,0,0,.71623.24581,7.65353,7.65353,0,0,1,6.07053,6.40873,20.5406,20.5406,0,0,1,.25331,3.54121,10.89445,10.89445,0,0,1-3.12357,7.147,15.99735,15.99735,0,0,1-4.00926,2.98162C33.1814,38.9804,33.14929,38.993,33.06188,39.03577Z\" />\n    <path class=\"cls-13\" d=\"M74.88219,20.89686c-1.38608,10.18316-6.191,7.87857-9.33414,13.56329-.17214-.21478-.56816,1.52353.22388-1.70391.79293-3.23079,3.0647-1.77186,5.21516-5.46659C73.71018,22.61922,73.1661,22.20058,74.88219,20.89686Z\" />\n    <path class=\"cls-14\" d=\"M60.52823,21.08814c-.51554,2.9145-4.89674,2.78279-8.64556,1.54618-4.07437-1.344-12.538-1.77522-13.21941-.172-.33983.36746-1.02217-1.14348-1.02217-1.14348s6.4282-6.59666,17.18943.36578c-.43794-.641,3.86745-2.51685,3.86745-2.51685S59.99306,18.7978,60.52823,21.08814Z\" />\n    <path class=\"cls-13\" d=\"M38.23067,49.073c.23368.54532,2.13708.17786,2.31547-.67368C37.73832,45.40759,45.1307,39.91,38.31272,32.73443,42.77509,43.80436,33.276,44.25488,38.23067,49.073Z\" />\n    <path class=\"cls-9\" d=\"M38.23067,49.073c.23368.54532.19176.38927.37015-.46226-2.80782-2.99253,4.67108-7.35591-.2881-15.87627C42.77509,43.80436,33.276,44.25488,38.23067,49.073Z\" />\n    <path class=\"cls-15\" d=\"M48.463,46.88834c13.49324-13.35523-3.56508-11.1186-9.12453-20.18344.00981-.156.02141-.30706.02141-.4673a7.359,7.359,0,0,0-.89015-3.49841c5.20356,7.25942,18.39533.85824,15.83279,15.69841C54.07149,39.20105,52.23588,46.72139,48.463,46.88834Z\" />\n    <path class=\"cls-16\" d=\"M48.463,46.88834c-5.55588,2.56466-10.41249,2.63933-10.18237,1.8784,11.03774-7.04465,2.12728-14.30408.04995-21.14235.14182-.552,1.0293-.75757,1.0293-1.38427,0-.06711-.008-.13087-.00981-.19715a2.27678,2.27678,0,0,0,.90442,1.25842C45.3849,32.169,61.6931,33.7957,48.463,46.88834Z\" />\n    <path class=\"cls-17\" d=\"M46.72281,46.68951c8.54477-12.00369-7.40666-14.28395-7.2907-18.08942-1.271,7.82739,14.01859,11.17815-.347,20.5467C38.855,49.90688,41.16693,49.25417,46.72281,46.68951Z\" />\n    <path class=\"cls-18\" d=\"M70.59821,25.83743c.67876,1.0663-.07493,2.32472-.86518,3.50345-.72961,1.089-2.49118.7324-3.68638,3.35747l.10257-2.04535c1.32453-2.17037-.916-5.15786-1.53948-7.17721-1.06141-3.43969-2.21558-6.61344-.809-10.10347.09544-.23406.1766-.49078.27293-.73156a8.39449,8.39449,0,0,1,1.83472,1.714c.39869.49162.25955-1.26849.784-.89851.38532.26762-.01873,1.51262.34875,1.80038.41207.32719.66-1.56716.95883-1.14768.69661.98492,1.09619.35991,1.39321.65522.26847.26762.8964,2.3306,1.14971,2.61.248.271.48432.55035.718.8314a18.27785,18.27785,0,0,1-.96508,4.54458A2.729,2.729,0,0,0,70.59821,25.83743Z\" />\n    <path class=\"cls-17\" d=\"M51.60528,10.15747a.29594.29594,0,0,0,.09811.01929c.37372-.00587-1.007-1.6393-.61009-1.6393.66985,0,1.6162.651,2.27177.69884a12.57113,12.57113,0,0,1,4.04583.59817c1.17558.50673,1.69825,2.07976,1.96137,2.146.26491.0688-.63952-1.818-.38-1.73411a3.4027,3.4027,0,0,1,1.081.57049c1.15952,1.56128,1.53591,9.29891-.165,9.09924-1.78745-.20974,2.81941.594,2.83815.52938a9.05311,9.05311,0,0,0-1.73661-8.64537,1.55143,1.55143,0,0,0,.54052.51008c.36658.13256-.22745-1.31883.107-1.12671,1.06408.6116,1.81866,1.04282,2.43856,1.47739.01873.02517.02408.08558.05441.07383.45667-.17869,3.27519-.802,1.13008,8.72172,3.25736-6.20067.70731-8.63363.95705-8.37943,1.15685,1.17453,1.39321,4.04206,1.54216,5.74261.14093,1.59485-.92583,5.23085-2.30833,6.43306-.97311.84566-.95348-.20134-1.31918-1.01009A14.24889,14.24889,0,0,0,61.45227,20.75a31.36244,31.36244,0,0,0-2.46442-2.1368,33.74522,33.74522,0,0,1-2.15671-2.77357c-.71176-.77854-1.58765-1.39852-2.26463-2.21063-.759-.90942-1.26744-1.94971-2.10586-2.787A7.03281,7.03281,0,0,0,51.60528,10.15747Z\" />\n    <path class=\"cls-19\" d=\"M57.85152,9.28832c1.99081-.00588,3.24041.891,4.88782,1.74836,1.36556.71395,3.04329.72066,4.19657,1.70391a6.67022,6.67022,0,0,1,2.48226,4.51858,22.23767,22.23767,0,0,1-.06957,7.13023,10.02024,10.02024,0,0,1-1.95423,4.21236l-1.065-.6376c-2.10051-5.10165-8.43149-7.19483-10.82723-12.20922a12.47981,12.47981,0,0,1-.98916-5.006C54.49426,9.061,56.40123,9.29251,57.85152,9.28832Z\" />\n    <path class=\"cls-20\" d=\"M38.04247,22.037a8.28325,8.28325,0,0,0-5.14381-3.38852c-.54765-.11494-1.52878-.43542-.55746-1.53528A9.97361,9.97361,0,0,1,35.67705,14.442c3.23149-2.25677,1.89536-2.48749,3.78092-2.69219.73674-.08054.5423-.14094.916,0s-.2872-.099-.52356-.24581c-2.10319-1.3096-1.95157,1.30289-1.04714.73828,2.69187-1.95811,8.89262-3.33231,10.631-3.0521.25331.04027,2.00062.99,2.2682.98576.37372-.00587-1.007-1.6393-.61009-1.6393.66985,0,1.61619.651,2.27177.69884a6.56748,6.56748,0,0,1,5.45242,6.56226,17.53683,17.53683,0,0,1-.12041,3.36838C57.19238,26.01864,41.96432,16.40176,38.04247,22.037Z\" />\n    <path class=\"cls-11\" d=\"M56.27011,17.81288c-.70552-.82888-5.29187-2.32305-5.29187-2.32305s-7.61715-2.469-14.64116,4.5622c3.59-2.68044,9.89873-1.55625,14.461-1.06127.60295.06628-1.30312-.50589-.80363-.67955,1.69468-.58978,3.2636,1.063,4.95293.74415C55.735,18.90687,56.20857,18.505,56.27011,17.81288Z\" />\n    <path class=\"cls-20\" d=\"M50.42792,16.65261c-2.79712-.693-5.59334.32132-6.13208.35236.25331-.35823.66628-1.1846,2.73825-1.46984a19.02326,19.02326,0,0,1,1.931.005,4.8184,4.8184,0,0,1,2.24144.55958,6.01306,6.01306,0,0,0,2.10943.41444s4.28666.3037,2.86669,1.67119c-1.41818,1.36665-3.48926-1.76263-8.03279-.76177A3.01387,3.01387,0,0,1,50.42792,16.65261Z\" />\n    <path class=\"cls-21\" d=\"M46.18764,10.98215c-1.76782-1.1007-4.85838-.15688-5.25975-.16191-.00892-.0386.01516-.08138.08741-.12417,2.69276-1.9581,6.6824-1.7836,8.42078-1.50339a.29764.29764,0,0,1,.05174.01426l.03121.0109c.3764.13591,1.60638.78778,2.05414.93124,2.62051,1.39685,6.76089,4.34659,7.12569,9.01954a16.90485,16.90485,0,0,1-3.38134-1.81968c-.2765-.19883-6.53969-6.35588-23.11636,1.042a.56693.56693,0,0,1-.198-.79532c3.74347-5.65787,10.57839-7.28292,21.46271-1.92455C51.92281,13.94113,51.17447,12.37313,46.18764,10.98215Z\" />\n    <path class=\"cls-22\" d=\"M56.78387,42.78084c6.1401-5.90536,8.642-10.31739,5.67-15.06836-4.8129-7.69988-19.63512.33138-26.08116-7.43729a14.759,14.759,0,0,0,3.5401,2.90277c4.77811,2.93632,13.77152,1.99166,16.63732,4.26186C60.23656,30.35936,61.17845,36.24627,56.78387,42.78084Z\" />\n    <path class=\"cls-23\" d=\"M36.78216,30.43822c-.00714.396.95616,2.68044.80542,3.20647-1.29331,4.49089-6.89825,6.694-6.89825,6.694s-6.27657,2.37591-7.27376,13.23526c-1.14525.77519-.98648-.875-.9508-1.60826C23.17743,37.72366,35.77427,39.316,36.78216,30.43822Z\" />\n    <path class=\"cls-24\" d=\"M58.13694,53.97158a2.43093,2.43093,0,0,0-.31039-.13255c-.55033-.1443-1.10422-.27685-1.65544-.42451-.17393-.04614-.33983-.12081-.51019-.18205.00089-.03524.00268-.06963.00357-.104a3.9066,3.9066,0,0,1,.59135-.0948c.79115-.00839,1.58319.00168,2.37523.00335A11.93347,11.93347,0,0,0,61.95,52.72742a8.20164,8.20164,0,0,0,1.52164-.63005,23.03432,23.03432,0,0,0,10.86292-11.6572,20.18244,20.18244,0,0,0,1.04535-3.20478c.016-.06041.02319-.12333.04281-.2282-.08473.04866-.13914.07215-.19.1032a27.68908,27.68908,0,0,1-10.24034,4.03366,27.2292,27.2292,0,0,1-4.02175.39095.47871.47871,0,0,0-.297.104,25.13918,25.13918,0,0,1-6.98387,4.56305,26.63,26.63,0,0,1-6.455,1.93377c-2.86045.52267-5.728,1.01933-8.58936,1.537A82.72338,82.72338,0,0,0,28.24007,52.094a27.35549,27.35549,0,0,0-6.15081,2.68631,11.13018,11.13018,0,0,0-3.62037,3.33818c-.31753.4933-.5432,1.03946-.81613,1.55877a.98459.98459,0,0,1-.18017.26175,7.02828,7.02828,0,0,0-2.34936,6.32232,12.08572,12.08572,0,0,0,1.89715,5.05047c.11684.18373.21585.375.30683.53693.04727-.39682.08473-.84147.15073-1.28192a8.21563,8.21563,0,0,1,4.564-6.28456,17.93072,17.93072,0,0,1,4.85036-1.70391c1.8588-.38592,3.73365-.71059,5.60762-1.03023a57.636,57.636,0,0,0,6.77516-1.36581c.42991-.12668.85537-.2735,1.27725-.42451a6.30016,6.30016,0,0,0,1.52611-.77015,22.54069,22.54069,0,0,1,5.09743-2.5848c.04905-.01762.09722-.03776.14538-.05537.00267-.00671.00357-.01594.0107-.03524-.02943-.00251-.0553-.00587-.08206-.00587-2.02648.00168-4.05564.01174-6.08212.00168a42.01463,42.01463,0,0,0-5.41763.26427,33.88314,33.88314,0,0,0-7.24433,1.75676,52.2247,52.2247,0,0,0-7.92665,3.69053.67153.67153,0,0,1-.22923.09061c.04728-.03608.09187-.07635.13825-.1099a37.70448,37.70448,0,0,1,9.0059-4.86255,29.02522,29.02522,0,0,1,7.0472-1.60827,38.34818,38.34818,0,0,1,6.41393-.04614q2.77482.19,5.54964.37249a1.45282,1.45282,0,0,0,.48789-.052,39.00941,39.00941,0,0,1,5.59156-1.08392c1.11581-.15017,2.21736-.40186,3.32336-.60908a1.27529,1.27529,0,0,0,.21853-.07886Z\" />\n    <path class=\"cls-8\" d=\"M24.07917,59.83835c7.24611-8.142,26.04638-3.87426,34.05777-5.86593a17.034,17.034,0,0,1-9.19856,2.26684S31.62675,54.4414,24.07917,59.83835Z\" />\n    <path class=\"cls-17\" d=\"M79.48369,28.9407a4.96126,4.96126,0,0,0-.59224.10067,14.89832,14.89832,0,0,0-1.94532.6116,8.57006,8.57006,0,0,0-1.6269,1.02519c-.97845.74835-1.91231,1.54451-2.87739,2.30208a7.77088,7.77088,0,0,1-2.62854,1.46229,8.06536,8.06536,0,0,1-.99362.19715,7.20157,7.20157,0,0,0,2.78642-2.8432.86486.86486,0,0,0-.10436.01594A34.33628,34.33628,0,0,0,65.804,34.966a3.39509,3.39509,0,0,0-1.10957,1.24668c-.42456.83392-.9624,1.61833-1.45119,2.422-.0214.03607-.04459.07131-.10435.16779.42813-.08474.80274-.14095,1.17022-.229A21.95788,21.95788,0,0,0,68.73138,36.878a58.36411,58.36411,0,0,0,6.37825-3.66789.73958.73958,0,0,1,.20693-.10235.50943.50943,0,0,1-.05619.07131,25.96759,25.96759,0,0,1-8.3423,5.40115,15.96009,15.96009,0,0,1-4.2929,1.04533.27838.27838,0,0,0-.15876.05957c-.33091.37669-.65379.75757-1.01949,1.18292.90621-.18289,1.7598-.34313,2.608-.52854a38.3621,38.3621,0,0,0,6.92055-2.12674,16.30236,16.30236,0,0,0,4.52212-2.69889,13.10555,13.10555,0,0,0,3.7622-5.527A8.58037,8.58037,0,0,0,79.48369,28.9407Z\" />\n    <path class=\"cls-9\" d=\"M38.43759,49.66442c.70374-.22232,1.5056-.4975,2.361-.80623,10.08426-2.95814,13.41654-5.42381,13.41654-5.42381L64.34483,36.3805a3.24747,3.24747,0,0,0,3.79787-.36662c-1.4601,1.64853-5.94031,2.93129-5.94031,2.93129a3.82857,3.82857,0,0,1-1.66792,2.30459c3.987-1.27436,10.68453-.90942,15.33152-4.84493-3.51423,9.34925-12.24185,2.22237-20.6769,8.03713-.974.54951-13.83932,3.64272-7.4459,3.43046,6.39252-.21141,10.60514,3.89189,15.94517,2.547-5.01269,1.70978-9.44205-1.03023-16.42415-1.49081a6.11535,6.11535,0,0,1,3.2092,1.537c-2.53132-1.69972-7.48515-1.77774-8.66161-1.3893A32.47835,32.47835,0,0,0,38.43759,49.66442Z\" />\n    <path class=\"cls-6\" d=\"M62.62517,52.54789c-7.34689,2.745-33.31389-5.20652-44.97241,7.12939,0,0-.87321-.36746,3.76933-5.26273C39.67828,46.20627,53.26517,53.96823,62.62517,52.54789Z\" />\n    <path class=\"cls-25\" d=\"M73.9849,41.613c2.17365-1.15019.40761,1.66112-1.76515,3.3214-8.55725,5.621-12.42737-.77519-20.91416,2.30292C64.29131,40.50477,65.56322,48.8951,73.9849,41.613Z\" />\n    <path class=\"cls-13\" d=\"M73.3204,43.20871c2.17455-1.1502,1.07211.06543-1.10065,1.72655-8.55725,5.621-12.42737-.77519-20.91416,2.30292C59.66037,42.86558,64.89961,50.49,73.3204,43.20871Z\" />\n    <path class=\"cls-26\" d=\"M31.07286,40.19436c-3.95842,3.40781-.85447,10.87026-.85447,10.87026l-2.81764.568S24.55725,44.41847,31.07286,40.19436Z\" />\n    <path class=\"cls-27\" d=\"M37.90511,34.47776c2.98353,4.99427-4.92885,11.86442-.67966,14.29654-.06779.328-2.42964,1.44215-2.319,1.12-5.2437-7.56816,3.40453-9.37274,2.26909-14.10441-6.06429,7.78125-6.1294,9.32156-3.18333,14.24787-.03656.02685-.36034.42451-.68233.198C28.703,46.98649,27.4061,43.33623,37.90511,34.47776Z\" />\n    <path class=\"cls-13\" d=\"M47.65488,44.62737c.18909,2.339,1.9257-1.46061,2.18882-4.08317.22655-9.814-10.35273-7.44064-10.83616-15.38045C37.97825,34.19588,49.42627,33.99788,47.65488,44.62737Z\" />\n    <path class=\"cls-14\" d=\"M57.91217,40.73464c.18731,2.339,5.18038-3.6813,5.44439-6.303-1.67506-16.83855-20.10072-6.5975-24.91807-12.80068C42.41742,28.42558,68.17214,18.97147,57.91217,40.73464Z\" />\n    <path class=\"cls-28\" d=\"M91.62565,73.52161c-.27026.22317-.49235.42619-.73674.60237a4.0191,4.0191,0,0,1-.63239.36746,1.80217,1.80217,0,0,1-1.626.005A4.76678,4.76678,0,0,0,85.944,74.1374a.66455.66455,0,0,0-.57084.38508,7.8,7.8,0,0,1-4.42223,3.688.47545.47545,0,0,0-.36569.40857,4.03945,4.03945,0,0,0,.00446,1.7081,3.44243,3.44243,0,0,0,1.65276,2.073,9.22952,9.22952,0,0,0,2.78463,1.07134,15.651,15.651,0,0,0,3.59362.45639,6.68629,6.68629,0,0,0,1.82847-.23826,3.24872,3.24872,0,0,0,2.4555-2.4791,19.99314,19.99314,0,0,0,.46916-2.48581A6.28855,6.28855,0,0,0,91.689,73.62061.954.954,0,0,1,91.62565,73.52161Z\" />\n    <path class=\"cls-29\" d=\"M87.77783,73.6634c.10078.57468,1.24782.73072,1.7803.71394a2.97044,2.97044,0,0,0,2.15314-1.21144,2.151,2.151,0,0,0,.24172-.32635,3.21847,3.21847,0,0,1,1.49132,2.97407c-.289,1.938-2.82655,3.20227-5.66559,2.82726a5.73545,5.73545,0,0,1-4.25633-2.45644c.51911-.62418.72247-1.417,1.40659-1.95727A4.89774,4.89774,0,0,1,87.77783,73.6634Z\" />\n    <path class=\"cls-30\" d=\"M18.74182,55.44058a1.87733,1.87733,0,0,0,1.42353.21813,26.28359,26.28359,0,0,1-.58957-6.34078,15.96157,15.96157,0,0,1,1.61976-6.79716,5.3783,5.3783,0,0,1,.48967-.78861.906.906,0,0,1-.03567.12332,13.04216,13.04216,0,0,0-.95438,4.35163,23.74614,23.74614,0,0,0,.68769,6.90036c.01248.05537.03032.10906.05441.1896.35053-.22148.69214-.4329,1.02483-.65522.04014-.02768.041-.1292.03211-.1938a17.46233,17.46233,0,0,1,0-4.13937,22.28154,22.28154,0,0,1,1.48151-5.72247,30.732,30.732,0,0,1,4.12254-7.22587c.03924-.052.07938-.104.11684-.15688a.32236.32236,0,0,0,.01873-.0688c-.248.08222-.47986.15688-.71176.23575a38.106,38.106,0,0,0-4.57743,1.86414,3.26543,3.26543,0,0,0-.64933.41612,11.27351,11.27351,0,0,0-3.85853,6.46075c-.083.37752-.14181.76176-.25331,1.141.025-.42115.03657-.844.07582-1.26514a22.30615,22.30615,0,0,1,1.30223-5.87012,2.45023,2.45023,0,0,0-.0223-1.37085,1.57537,1.57537,0,0,0-.1998-.40521,2.00646,2.00646,0,0,0-.33983.31712,10.91356,10.91356,0,0,0-1.2826,2.84824,30.59019,30.59019,0,0,0-.9963,4.65952,29.23919,29.23919,0,0,0-.34964,4.42881A12.73974,12.73974,0,0,0,17.032,53.016a5.90939,5.90939,0,0,0,1.08192,1.87757c.17482.19967.38978.37.58511.55455C18.71417,55.44478,18.72755,55.4431,18.74182,55.44058Z\" />\n    <path class=\"cls-6\" d=\"M25.97544,35.18835s-3.96556.52435-5.63795,3.08985c-1.67327,2.56383-2.154,6.97335-2.154,6.97335s-.85626,6.57652,1.98189,10.40632C18.3672,41.61386,25.97544,35.18835,25.97544,35.18835Z\" />\n    <path class=\"cls-31\" d=\"M18.74182,55.44058c-.01427.00252-.02765.0042-.04192.00588a4.51105,4.51105,0,0,1-1.97921-1.46816,7.46123,7.46123,0,0,1-1.40748-3.19137,17.15134,17.15134,0,0,1-.24172-5.16708c.08919-.98745.2435-1.97153.37016-2.95394.00446-.03524.00535-.06964.00892-.14095-.06422.052-.10971.08138-.14628.11746A28.51445,28.51445,0,0,0,8.49791,52.87a.54874.54874,0,0,0,.00713.34229,31.7303,31.7303,0,0,0,3.76042,7.56145c.66717,1.00171,1.403,1.96314,2.10854,2.9422.0553.07718.11951.14681.2212.271.025-.49247.30415-.891.08919-1.37336a4.18427,4.18427,0,0,1-.41653-1.943,1.20192,1.20192,0,0,1,.264-.71982,3.12022,3.12022,0,0,0,.73852,1.35071.64475.64475,0,0,0,.06868-.59481,6.19576,6.19576,0,0,1-.4308-2.47994,3.70932,3.70932,0,0,1,.15608-.78274,5.18978,5.18978,0,0,0,1.13544,1.67119.85238.85238,0,0,0,.06779-.094,14.63112,14.63112,0,0,1,2.41447-3.3751C18.72576,55.59747,18.72309,55.50938,18.74182,55.44058Z\" />\n    <path class=\"cls-6\" d=\"M15.67355,58.72926s-4.45969-8.20911-2.37256-15.2588c.25956-.193-.41832.30454-1.22552,1.17788-.12309.13256-1.61887,9.44154,1.4164,13.54568-4.07973-4.55214-2.14779-12.68575-2.31993-12.44833a7.07076,7.07076,0,0,0-.908,1.651C8.1777,56.58827,15.38813,62.1203,15.38813,62.1203Z\" />\n    <path class=\"cls-2\" d=\"M83.92109,88.2846c-.18464.26343-.39781.52854-.56728.82049a1.01317,1.01317,0,0,0-.08384.8658.652.652,0,0,0,.79828.45723,8.86075,8.86075,0,0,1,.9847-.104c.34964-.01091.37461.03355.41386.35319a.871.871,0,0,0,1.62333.45975,1.28089,1.28089,0,0,0-.95705-2.0462,6.8966,6.8966,0,0,0-1.00968.01762c-.06511.00252-.12933.01342-.19444.01846-.01605-.01762-.03211-.03775-.04905-.05538.091-.09983.16144-.23238.2756-.29531a1.34483,1.34483,0,0,1,.79918-.14933,7.42826,7.42826,0,0,0,5.09118-1.03107,6.15383,6.15383,0,0,0,1.97029-2.18462c.00268-.00588.00892-.01175.0116-.01762.06065-.15772.18463-.34984.01962-.46981a.6373.6373,0,0,0-.46113.005c-.67877.20974-1.33791.47569-2.0247.65186a10.20838,10.20838,0,0,1-3.07719.21394,14.3557,14.3557,0,0,1-4.086-.745,11.98644,11.98644,0,0,1-3.96823-2.27271,3.378,3.378,0,0,0-.41653-.32719c-.25242-.15772-.42457-.0797-.43438.20722a2.25135,2.25135,0,0,0,.06333.61159,6.50155,6.50155,0,0,0,3.73544,4.3961C82.88376,87.91379,83.42785,88.08913,83.92109,88.2846Z\" />\n    <path class=\"cls-32\" d=\"M7.16446,50.54112a26.03388,26.03388,0,0,0,7.6332,19.05673c-.07313-.49666-.17036-.99332-.21495-1.48913-.074-.8465-.12131-1.69552-.165-2.54621a.76731.76731,0,0,0-.15877-.448,53.67218,53.67218,0,0,1-5.167-8.3207,19.73106,19.73106,0,0,1-1.675-4.63268C7.309,51.63931,7.251,51.10993,7.16446,50.54112Z\" />\n    <path class=\"cls-33\" d=\"M70.78016,26.48258a14.648,14.648,0,0,0,2.237-4.699,3.497,3.497,0,0,0,.02052-.891,11.95051,11.95051,0,0,1,.6529-4.86,1.24052,1.24052,0,0,0,.10881-.43038.58472.58472,0,0,0-.15163-.34817c-.107-.11829-.25242-.07634-.38977-.00251a2.72662,2.72662,0,0,0-1.015.97821,7.60726,7.60726,0,0,0-.99183,2.60578,30.16182,30.16182,0,0,0-.50663,7.55641A.61061.61061,0,0,0,70.78016,26.48258Z\" />\n    <path class=\"cls-34\" d=\"M71.3296,16.81453a6.04864,6.04864,0,0,1,1.147-1.2945l.6306-.37837a11.93076,11.93076,0,0,0-.86072,4.68637c0,1.36413.44686,2.631.51732,3.98837a3.867,3.867,0,0,1-1.07835,2.59067c-.27829.40941-.65825,1.29618-1.263,1.29953a5.696,5.696,0,0,1-.24171-2.14939c-.008-.828-.14895-1.636-.11417-2.47238A32.381,32.381,0,0,1,71.3296,16.81453Z\" />\n    <path class=\"cls-2\" d=\"M93.04115,82.20642c-.02675.02013-.03567.02349-.03835.02852a3.85263,3.85263,0,0,1-3.37866,2.02187,14.4871,14.4871,0,0,1-6.98477-1.19215,4.14238,4.14238,0,0,1-2.18257-1.89435,9.95277,9.95277,0,0,1-.43437-1.25339,1.17077,1.17077,0,0,0-1.09708.93208.96458.96458,0,0,0,.13379.48155,4.43465,4.43465,0,0,0,1.33344,1.45306,11.99729,11.99729,0,0,0,4.66662,2.0957,13.34546,13.34546,0,0,0,6.7163-.10655,8.88175,8.88175,0,0,0,1.51361-.64683.86845.86845,0,0,0,.51465-.93962A1.1869,1.1869,0,0,0,93.04115,82.20642Z\" />\n    <path class=\"cls-35\" d=\"M93.04115,82.20642c-.02675.02013-.03567.02349-.03835.02852a3.85263,3.85263,0,0,1-3.37866,2.02187,14.4871,14.4871,0,0,1-6.98477-1.19215,4.14238,4.14238,0,0,1-2.18257-1.89435,9.95277,9.95277,0,0,1-.43437-1.25339,1.17077,1.17077,0,0,0-1.09708.93208.96458.96458,0,0,0,.13379.48155,4.43465,4.43465,0,0,0,1.33344,1.45306,11.99729,11.99729,0,0,0,4.66662,2.0957,13.34546,13.34546,0,0,0,6.7163-.10655,8.88175,8.88175,0,0,0,1.51361-.64683.86845.86845,0,0,0,.51465-.93962A1.1869,1.1869,0,0,0,93.04115,82.20642Z\" />\n    <path class=\"cls-36\" d=\"M68.60116,61.15634a4.78678,4.78678,0,0,0,.54051,2.32221,6.575,6.575,0,0,0,3.58292,3.05965,10.0399,10.0399,0,0,0,4.28665.66529.57857.57857,0,0,0,.10079-.02685,13.94129,13.94129,0,0,1-2.93091-.74247,9.89093,9.89093,0,0,1-4.14305-2.75511,7.29945,7.29945,0,0,1-1.345-2.29452C68.66627,61.30735,68.63238,61.23185,68.60116,61.15634Z\" />\n    <path class=\"cls-36\" d=\"M80.69227,49.427a2.93972,2.93972,0,0,0,.91691-4.29458A6.12537,6.12537,0,0,1,80.69227,49.427Z\" />\n    <path class=\"cls-36\" d=\"M83.32081,57.86515a4.15243,4.15243,0,0,0,2.69544.75086c.39067-.00923.77955-.06964,1.17022-.08725a2.64523,2.64523,0,0,1,.64041.04614c.39424.08473.56995.02768.70464-.328a5.29024,5.29024,0,0,0,.34607-2.50846,4.09346,4.09346,0,0,0-.314-1.20892,3.1552,3.1552,0,0,0-4.267-1.29366,3.97217,3.97217,0,0,0-.55746.36326c-.18552.14178-.35321.30622-.54586.47568.08562.09313.157.1829.23725.26092a.62555.62555,0,0,1,.198.625,1.35012,1.35012,0,0,0,.82594,1.60911,9.54992,9.54992,0,0,0,1.49934.57636,6.71453,6.71453,0,0,0,.81256.19715.26691.26691,0,0,0,.18641-.06544,2.12161,2.12161,0,0,0,.88748-1.00758,1.79606,1.79606,0,0,1-.008.98745,1.36613,1.36613,0,0,0,.08562.80371.24375.24375,0,0,0-.0214.02517c-.04906-.02181-.09722-.0453-.1436-.07131a4.37052,4.37052,0,0,0-1.72055-.47149,4.9132,4.9132,0,0,1-2.1032-.6527,2.44481,2.44481,0,0,1-1.2166-2.02942c-.00178-.02685-.00624-.052-.016-.12333A2.18588,2.18588,0,0,0,83.32081,57.86515Z\" />\n    <path class=\"cls-37\" d=\"M84.33138,55.13269a1.52224,1.52224,0,1,0,1.51808-1.42957A1.47643,1.47643,0,0,0,84.33138,55.13269Z\" />\n    <g class=\"cls-38\">\n        <path class=\"cls-11\" d=\"M84.83069,54.89451a.18822.18822,0,0,0,.09511-.02566l.35891-.211a.16691.16691,0,0,0,.08435-.14314v-.422a.16669.16669,0,0,0-.08435-.14314l-.35891-.211a.18918.18918,0,0,0-.19023,0l-.35891.211a.16671.16671,0,0,0-.08435.14314v.422a.16693.16693,0,0,0,.08435.14314l.35891.211A.18826.18826,0,0,0,84.83069,54.89451Z\" />\n    </g>\n    <path class=\"cls-11\" d=\"M91.12527,79.21976a.6396.6396,0,0,0,.84556-.18793,3.73007,3.73007,0,0,0-.04549-3.66285c-.36391-.66109-1.45386-.12752-1.09084.53106a2.636,2.636,0,0,1,.09009,2.52859A.56432.56432,0,0,0,91.12527,79.21976Z\" />\n    <path class=\"cls-3\" d=\"M25.13523,82.55793c-.38353-10.335,6.39073-6.97334,9.4046-11.33672a3.19488,3.19488,0,0,0,.50216-.81378C31.65887,72.15916,22.17667,70.98883,25.13523,82.55793Z\" />\n    <path class=\"cls-6\" d=\"M19.97626,62.40973c9.30381-7.53376,27.67238-6.71159,29.01653-6.605-7.70456,5.16876-30.81824.30957-31.66558,16.04238A8.165,8.165,0,0,1,19.97626,62.40973Z\" />\n    <path class=\"cls-3\" d=\"M34.84754,70.81768s-.00089,2.28362,0,3.89692c.00089,1.61246-2.15492.73324-2.98621-1.48074A5.94242,5.94242,0,0,0,34.84754,70.81768Z\" />\n    <path class=\"cls-3\" d=\"M33.69516,71.58364a4.06977,4.06977,0,0,0-.29166-4.9196c.88569-.04362,2.58662-1.60574,2.99156-2.12589a5.29287,5.29287,0,0,0,.72514-2.96485c1.25674-.05285,2.14065-.77687,3.28412-1.03358a12.16285,12.16285,0,0,0-2.88185,3.02441,27.36537,27.36537,0,0,0-2.0577,5.99932,8.97872,8.97872,0,0,0-.48433,2.27859s-.16055,6.0161,1.12206,8.98682a7.72868,7.72868,0,0,1-4.14483-3.36334c-.50038-.8163-1.44316-2.84572-.27561-4.13854A4.34707,4.34707,0,0,0,33.69516,71.58364Z\" />\n    <path class=\"cls-36\"\n    d=\"M10.94628,79.39845A32.7025,32.7025,0,0,0,30.50381,91.57664a37.8982,37.8982,0,0,0,8.23883.74163c6.79478-.02769,13.58868-.01175,20.38257-.01259q6.85544-.0025,13.71-.0109a10.27727,10.27727,0,0,0,3.21187-.41025A3.51515,3.51515,0,0,0,78.293,90.012a3.32169,3.32169,0,0,0-1.26388-4.037,5.32777,5.32777,0,0,0-3.34031-.83139c-.32288.0151-.64576.06208-.96775.09312a.74757.74757,0,0,1-.22387.00839,2.32386,2.32386,0,0,1-.30148-.10487,1.04793,1.04793,0,0,1,.173-.23239A7.08841,7.08841,0,0,0,74.876,81.20219a4.51679,4.51679,0,0,0,.13914-1.64518c-.00357-.04362-.00714-.08641-.00892-.12752-.0116-.28692.09187-.37585.39334-.38927.88838-.03859,1.77675-.07131,2.66244-.13675.42367-.03188.842-.1292,1.31918-.15772-.0562.06879-.09723.17031-.17126.20219a2.44582,2.44582,0,0,0-1.403,1.50591,6.78282,6.78282,0,0,0-.42367,2.485,5.738,5.738,0,0,0,1.5609,3.61671,9.05912,9.05912,0,0,0,3.029,2.18378c.14984.0688.18909.1292.13736.2886a1.99555,1.99555,0,0,0,.03835,1.3591,1.12675,1.12675,0,0,0,.55924.61663,2.35408,2.35408,0,0,0,1.98367.10319c.01873.08977.03479.19128.05887.27853.19266.68794.66449.96144,1.37715,1.36413h.4977c.02052,0,.03925-.04949.05976-.05285a1.943,1.943,0,0,0,1.63671-2.29956c-.03746-.26343-.11863-.52267-.173-.76009.56817-.14094,1.15417-.25,1.71342-.43373a7.16639,7.16639,0,0,0,5.00912-4.98168,2.3929,2.3929,0,0,0-.71444-2.636.31454.31454,0,0,1-.0437-.24581c.15965-.94382.40761-1.88092.47272-2.83062a7.257,7.257,0,0,0-2.26373-5.876.27414.27414,0,0,1-.0785-.297c.10971-.505.23548-1.00926.30148-1.52018a3.07144,3.07144,0,0,0-1.01235-2.62927.69919.69919,0,0,1-.16679-.2198,2.15209,2.15209,0,0,0-1.1836-1.22654,5.94558,5.94558,0,0,0-3.54367-.44884,9.05573,9.05573,0,0,0-2.26553.76932.78844.78844,0,0,1-.91156-.03021c-.04994-.0411-.12933-.05117-.1766-.08976-.08206-.073-.22031-.17451-.20425-.23575a.41607.41607,0,0,1,.2426-.2391,5.022,5.022,0,0,1,1.76247-.323,12.33524,12.33524,0,0,0,1.37626-.06293,10.648,10.648,0,0,0,4.03156-1.35909.80931.80931,0,0,1,.26937-.10152,3.74959,3.74959,0,0,0,3.19492-2.938,1.179,1.179,0,0,1,.10882-.44967,3.26947,3.26947,0,0,0,.34429-3.13851c-.25064-.6871-.59849-1.34568-.8741-2.02439a4.22321,4.22321,0,0,1-.33449-1.12,16.5909,16.5909,0,0,0-.55835-3.18213A11.05328,11.05328,0,0,0,88.94448,46.114a12.16135,12.16135,0,0,0-6.57269-2.57054.44649.44649,0,0,1-.42634-.28776,4.346,4.346,0,0,0-2.691-2.36752,1.35074,1.35074,0,0,0-.96954-.00084,8.26344,8.26344,0,0,0-1.28974.64683,9.19551,9.19551,0,0,0-2.542,2.56719c-.05263.0755-.11239.1745-.19177.19967a.47661.47661,0,0,1-.347-.00923c-.06333-.04027-.0776-.203-.05263-.29783a1.01759,1.01759,0,0,1,.19088-.30873A19.24829,19.24829,0,0,0,77.53838,35.576a.53884.53884,0,0,1,.16144-.26176c.44329-.42534.90264-.83559,1.34237-1.26429a4.99626,4.99626,0,0,0,1.36645-2.43044,4.35254,4.35254,0,0,0,.10614-.73408c.00535-.07467-.07225-.15353-.11149-.23071-.08474.04614-.19534.07383-.24707.14011-.12041.15436-.20514.33138-.31575.49078-.07314.10571-.16857.19548-.25509.297a.13722.13722,0,0,1-.00713-.12417,13.67783,13.67783,0,0,0,.96061-3.50932,9.70793,9.70793,0,0,0,.08385-1.01681c.00713-.24665-.1668-.40269-.34251-.33642a.81219.81219,0,0,0-.24706.17786,11.32437,11.32437,0,0,1-2.38059,1.59988c-.01873-.02433-.033-.03524-.03389-.04782-.02319-.11913-.04638-.23659-.06511-.35572a26.10057,26.10057,0,0,0-1.07122-4.10246,6.35786,6.35786,0,0,1-.35053-3.16367,2.38044,2.38044,0,0,1,.9401-1.64183.95144.95144,0,0,0,.12487-.13591.79082.79082,0,0,0-.157-.07382,1.80746,1.80746,0,0,0-2.18346.83643c-.05352.10151-.12487.193-.223.34565a2.47148,2.47148,0,0,1-.24528-.47317,6.67119,6.67119,0,0,1-.13736-2.17791,7.048,7.048,0,0,1,.84823-2.5395A4.16147,4.16147,0,0,0,75.379,14.197c.124-.40186-.11417-.69885-.561-.69214a2.13144,2.13144,0,0,0-.66092.10991,4.48958,4.48958,0,0,0-2.49386,2.05207c-.04549.0797-.08652.15856-.13647.2542a3.67846,3.67846,0,0,1-1.05338-1.33561,7.85782,7.85782,0,0,0-.49413-1c-.132-.23155-.23012-.22651-.39067-.01594-.0437.057-.08206.11913-.12933.17367-.12309.1401-.21853.14094-.31575-.01762a2.709,2.709,0,0,1-.21049-.443,4.1339,4.1339,0,0,0-1.40213-1.81968c-.04371-.031-.09365-.05537-.19623-.11493.03746.23071.06868.4094.09366.58894.02676.18373.04905.36746.074.56125a.34817.34817,0,0,1-.08741-.01174c-.06333-.03775-.12666-.07718-.1882-.11829A25.86921,25.86921,0,0,0,58.6846,8.80676a9.10939,9.10939,0,0,1-2.77215-.78526.52509.52509,0,0,0-.06332-.02684.365.365,0,0,0-.421.0948.53611.53611,0,0,1-.34875.1099c-.37729-.00839-.75279-.08641-1.1283-.11578A6.95447,6.95447,0,0,1,52.92,7.90489c-.56727-.13507-1.11938-.65438-1.67773-.65438h-.40762c-.13022,0-.28453.35235-.38978.47568a1.12887,1.12887,0,0,1-.70106.48911,33.38985,33.38985,0,0,0-5.68967.81294,23.447,23.447,0,0,0-7.91774,3.31637,14.03448,14.03448,0,0,0-4.31787,4.37763,10.68882,10.68882,0,0,0-.56192,1.1351,1.21519,1.21519,0,0,0-.05352.917.498.498,0,0,0,.57.35488,5.63232,5.63232,0,0,1,4.11184,1.141,7.053,7.053,0,0,1,2.66868,3.22911A4.69752,4.69752,0,0,1,37.444,28.78885c-.14807.15772-.31575.30034-.49592.47149-.06779-.2391-.124-.45639-.19088-.67368a7.00143,7.00143,0,0,0-1.61173-2.89018c-.46827-.48407-.65379.08893-.53605.96563a5.42113,5.42113,0,0,1-1.73482,4.81473.85193.85193,0,0,1-.32913.17366c-1.45386.48492-2.91753.94466-4.36336,1.45055a45.57017,45.57017,0,0,0-7.4352,3.32643c-.03211.01762-.066.0344-.10078.052a.6001.6001,0,0,1-.30594-.56546c.01249-.302.06512-.604.10258-.90522.00357-.03608.016-.06964.01962-.10487.0767-.53273-.14449-.7064-.66628-.46814a2.18544,2.18544,0,0,0-.68947.52938A8.54342,8.54342,0,0,0,17.775,37.248c-.18909.42451-.33894.86412-.52981,1.28779a1.14731,1.14731,0,0,1-.31486.41947,34.81094,34.81094,0,0,0-5.56569,5.423,29.78315,29.78315,0,0,0-3.52316,5.558c-.02408.052-.05173.10235-.07849.15269-.00713.01174-.0214.01762-.05173.04362a18.15819,18.15819,0,0,1-.19177-5.19477c-.14717.51679-.31039,1.03107-.43883,1.55206A20.1438,20.1438,0,0,0,6.549,52.8692a.87593.87593,0,0,1-.05708.33223,27.82712,27.82712,0,0,0,4.45433,26.197ZM9.09194,56.79381a53.67218,53.67218,0,0,0,5.167,8.3207.77767.77767,0,0,1,.15876.448c.04371.85069.091,1.69887.165,2.54621.0446.49833.14182.995.215,1.48913a26.03384,26.03384,0,0,1-7.6332-19.05673c.08741.568.14449,1.09819.25242,1.61833A19.74342,19.74342,0,0,0,9.09194,56.79381ZM28.23382,35.133a.32236.32236,0,0,1-.01873.0688c-.03746.052-.0776.104-.11684.15688a30.749,30.749,0,0,0-4.12254,7.22587A22.29925,22.29925,0,0,0,22.4942,48.307a17.46242,17.46242,0,0,0,0,4.13938c.00892.06459.008.16611-.03211.19379-.33269.224-.67519.43542-1.02483.65522-.0232-.0797-.04193-.13255-.05441-.1896a23.67922,23.67922,0,0,1-.68769-6.90036,13.07756,13.07756,0,0,1,.95438-4.35162,1.06993,1.06993,0,0,0,.03567-.12333,5.51468,5.51468,0,0,0-.48967.78861,15.95148,15.95148,0,0,0-1.61976,6.79717,26.28748,26.28748,0,0,0,.58957,6.34077,1.88163,1.88163,0,0,1-1.42353-.21812c-.01873.06963-.017.15772-.05977.2047a14.70369,14.70369,0,0,0-2.41447,3.37509.894.894,0,0,1-.06779.094,5.2355,5.2355,0,0,1-1.13544-1.67119,3.67812,3.67812,0,0,0-.15608.78274,6.19063,6.19063,0,0,0,.4308,2.47993.64477.64477,0,0,1-.06868.59482,3.1156,3.1156,0,0,1-.73852-1.35071,1.20571,1.20571,0,0,0-.264.71982,4.18425,4.18425,0,0,0,.41653,1.943c.215.48072-.06333.8809-.08919,1.37336-.10168-.12416-.1668-.19295-.2212-.271-.70553-.97905-1.44138-1.93965-2.10854-2.94219A31.71506,31.71506,0,0,1,8.505,53.20982a.54874.54874,0,0,1-.00713-.34229A28.51741,28.51741,0,0,1,15.30429,42.6399c.03657-.03607.08206-.06544.14628-.11745-.00357.07047-.00446.10571-.00892.14094-.12665.98409-.281,1.96818-.37015,2.95394a17.15014,17.15014,0,0,0,.24171,5.16709,7.47664,7.47664,0,0,0,1.40748,3.19136,4.51487,4.51487,0,0,0,1.9801,1.46816c-.19712-.18457-.41118-.354-.586-.55454a5.91813,5.91813,0,0,1-1.08192-1.87757,12.70984,12.70984,0,0,1-.66093-4.42126,29.00183,29.00183,0,0,1,.34964-4.42882,30.65635,30.65635,0,0,1,.99629-4.65952A10.88467,10.88467,0,0,1,19.00048,36.654a2.07546,2.07546,0,0,1,.33983-.31712,1.63449,1.63449,0,0,1,.19979.40521,2.44241,2.44241,0,0,1,.0223,1.37084,22.30662,22.30662,0,0,0-1.30223,5.87013c-.03924.42115-.05084.844-.07581,1.26513.11149-.3792.17036-.76344.25331-1.141a11.27347,11.27347,0,0,1,3.85852-6.46075,3.26612,3.26612,0,0,1,.64933-.41611A38.38537,38.38537,0,0,1,27.523,35.36621C27.754,35.28986,27.985,35.21436,28.23382,35.133ZM73.80027,15.60309a1.24076,1.24076,0,0,1-.10882.43038,11.92206,11.92206,0,0,0-.6529,4.86,3.4961,3.4961,0,0,1-.02052.891,14.65637,14.65637,0,0,1-2.237,4.699.639.639,0,0,1-.03478-.08725,30.25357,30.25357,0,0,1,.50662-7.55642,7.61216,7.61216,0,0,1,.99184-2.60577,2.73962,2.73962,0,0,1,1.015-.97822c.13647-.073.28185-.11577.38978.00252A.57658.57658,0,0,1,73.80027,15.60309Zm1.114,13.43828a10.16542,10.16542,0,0,1-1.3397.78358,50.66276,50.66276,0,0,1-5.1108,1.92874,4.60476,4.60476,0,0,0-2.38058,1.9061c-.18374.26343-.35589.53525-.53428.80287a1.04891,1.04891,0,0,1,.058-.25c.20336-.651.43527-1.297.59849-1.9581a7.71827,7.71827,0,0,1,1.13365-2.5739c.29524-.427.62436-.83559.91246-1.26933a5.26545,5.26545,0,0,0,.46737-.8658,2.52076,2.52076,0,0,0,.09722-.58474c-.03032-.01427-.05976-.02853-.09187-.04195a2.32127,2.32127,0,0,0-.272.219c-.31664.34145-.62079.69464-.94545,1.03023a.3878.3878,0,0,1-.30683.1208.323.323,0,0,1-.14538-.27685,4.8862,4.8862,0,0,1,.18641-1.1007c.16947-.48072.437-.93124.63506-1.40692a2.51588,2.51588,0,0,0,.18285-.7366c.0107-.11745-.1106-.245-.17036-.36662a1.86213,1.86213,0,0,0-.31575.2089c-.1552.15353-.27918.33306-.43883.48407-.15788.14682-.30415.12249-.39513-.06459A.775.775,0,0,1,66.63,24.605a9.69376,9.69376,0,0,1,.24083-.98912c.08384-.29867.20246-.594.26758-.89516a.50519.50519,0,0,0-.23815-.55958,1.648,1.648,0,0,0-.17393.25c-.08919.17953-.15966.36746-.24261.547-.19176.41444-.36034.84314-.58689,1.24081-.1998.34984-.39691.3188-.61187-.021-.41564-.66444-.82683-1.33392-1.29153-1.96817a2.18794,2.18794,0,0,1-.44418-1.11412c-.05173-.542-.08028-1.089-.14093-1.63176a.83216.83216,0,0,0-.31664-.604c-.04994.229-.09187.41695-.13111.60572-.05887.27685-.099.55874-.18017.82972-.05619.19128-.21942.21057-.3211.04027a1.217,1.217,0,0,1-.16768-.51512c-.025-.33222.00713-.66612-.0116-.99919a1.348,1.348,0,0,0-.12576-.44632c-.02587-.06124-.11239-.10235-.17125-.15269a.91675.91675,0,0,0-.11417.18709,1.451,1.451,0,0,0-.04371.25084c-.03835.245-.05976.49582-.1213.73408-.06511.25924-.23815.30286-.4094.09313a2.128,2.128,0,0,1-.35945-.64935c-.12041-.35739-.17125-.73156-.28631-1.09231a1.55156,1.55156,0,0,0-.29167-.46645.27961.27961,0,0,0-.23636-.06628c-.05084.01258-.10079.12249-.10347.19128-.00624.27518.00536.552.00982.828.00089.13675,0,.2735,0,.42116a.60474.60474,0,0,1-.10525-.02182.56272.56272,0,0,1-.10258-.08305,1.89254,1.89254,0,0,1-.56727-1.06631c-.02765-.18373-.03746-.36746-.074-.54783-.0446-.2131-.18017-.29447-.41029-.26763a.46534.46534,0,0,0-.41921.48072c-.01695.18793-.00357.37585-.00357.5923-.27472-.13255-.51911-.2542-.76707-.36913a25.45378,25.45378,0,0,0-8.01941-2.2207,18.20637,18.20637,0,0,0-5.42477.13926,7.51724,7.51724,0,0,0-3.021,1.18041c-.132.09228-.25331.19967-.38.30034a7.26735,7.26735,0,0,1,2.48851-.92787,15.64743,15.64743,0,0,1,4.92974-.02853,25.30927,25.30927,0,0,1,8.18532,2.56886,17.373,17.373,0,0,1,5.23835,3.92629c.10971.12248.21317.25084.31574.37668-2.97461-1.33644-6.33454,1.17789-9.69536.06209,4.606,2.23328,7.33351-.64347,9.93084,1.21815.66092.47317.77866,1.69384-.73228,1.48914-1.44138-.1938,2.171.47736,2.81852,4.00849A10.7215,10.7215,0,0,1,63.9497,31.226a16.69422,16.69422,0,0,1-3.7283,7.079,20.43033,20.43033,0,0,1-6.79033,5.02362.89405.89405,0,0,0-.13022.0411.28584.28584,0,0,1,.0116-.052c.03657-.05453.074-.10823.11149-.16108a16.36908,16.36908,0,0,0,2.773-5.65955,7.4865,7.4865,0,0,0-.09276-4.2434,7.40356,7.40356,0,0,0-2.98888-3.71823,17.066,17.066,0,0,0-5.15719-2.25509c-.39245-.1099-.792-.20722-1.23622-.32216.04994.05034.0553.06376.06778.068.07582.0302.15342.05788.231.08641a15.56965,15.56965,0,0,1,3.61234,1.82471,8.0156,8.0156,0,0,1,3.30018,4.34576,8.93582,8.93582,0,0,1-.05352,4.83654,18.953,18.953,0,0,1-2.75431,5.76778,1.86978,1.86978,0,0,1-1.10332.82552c-.60206.16695-1.19074.38424-1.84186.60069a6.60161,6.60161,0,0,0,1.54038-6.01443.42728.42728,0,0,0-.01516.06292,6.28256,6.28256,0,0,1-1.26031,3.40782,12.3428,12.3428,0,0,1-4.309,3.56469,2.38621,2.38621,0,0,1-.43884.13759,6.102,6.102,0,0,0,1.35932-2.2207,5.08432,5.08432,0,0,0,.18284-2.516,5.79642,5.79642,0,0,1-1.19519,2.19805A16.35185,16.35185,0,0,1,40.291,47.24825a15.02913,15.02913,0,0,1-3.06559,1.52688,51.27738,51.27738,0,0,1-5.92693,1.5789c-1.75355.40354-3.50532.82218-5.24549,1.2794A7.726,7.726,0,0,0,23.4013,52.834a6.92611,6.92611,0,0,1-.41564-2.16785C22.8706,40.89572,31.13619,35.67327,33.655,32.94a8.12021,8.12021,0,0,0,1.52254-2.75847c.14985-.40017.27829-.80623.41921-1.2215a.65989.65989,0,0,1,.05887.07047,5.52411,5.52411,0,0,1,.79828,4.04038,10.62578,10.62578,0,0,1-3.29482,5.855c-.01962.01762-.03567.04027-.09811.10739.0883-.04279.11952-.0537.149-.07215a15.93672,15.93672,0,0,0,4.00927-2.98163,10.89265,10.89265,0,0,0,3.12356-7.147,20.55154,20.55154,0,0,0-.25331-3.5412,7.65338,7.65338,0,0,0-6.07053-6.40873,3.2887,3.2887,0,0,1-.71622-.24581.5248.5248,0,0,1-.281-.724,1.63731,1.63731,0,0,1,.17392-.32047,7.05053,7.05053,0,0,1,2.22-2.09067c.4647-.27769.9294-.55454,1.37715-.85572a19.374,19.374,0,0,1,5.99739-2.75679,8.29439,8.29439,0,0,1,2.76055-.35991c.297.02265.586.12584.88123.15856a1.10347,1.10347,0,0,0,.38532-.10319c-.07314-.07467-.13111-.177-.2212-.22484a4.06727,4.06727,0,0,0-1.84631-.42451,12.70418,12.70418,0,0,0-2.7989.31629,2.68691,2.68691,0,0,1-.28631.02516,6.9497,6.9497,0,0,1,2.54648-1.276,13.11581,13.11581,0,0,1,4.67643-.41024,3.661,3.661,0,0,1,1.48775.30873c.45846.2433.94011.44716,1.41462.66361a2.77,2.77,0,0,0,.32645.10487c.016-.01762.03211-.03272.04905-.05034a3.408,3.408,0,0,0-.1543-.35907c-.17125-.31545-.35767-.62334-.52981-.93878a.578.578,0,0,1-.02052-.21813.6606.6606,0,0,1,.21318-.00839,10.28695,10.28695,0,0,1,1.081.36746,4.39254,4.39254,0,0,0,1.55018.33139c.735.04782,1.4717.11325,2.2022.21141a3.15165,3.15165,0,0,1,2.41893,1.56716c.124.21057.256.417.39067.6225a1.9818,1.9818,0,0,0,.17215.20135c.02586-.01091.05441-.02014.08027-.03356-.16679-.53693-.33358-1.073-.5093-1.63931a3.13423,3.13423,0,0,1,1.59211.98829c.23191.25336.43884.52434.66807.7777a2.75226,2.75226,0,0,0,.32466.26175c.03033-.01594.06155-.02852.09276-.0453-.04459-.35907-.09008-.7173-.1329-1.07805.0223-.00755.04638-.01594.07047-.02181.34518.198.68768.40185,1.03375.59985a10.10664,10.10664,0,0,1,3.10216,2.47322c.11328.146.198.125.25777-.052.074-.22232.1222-.45219.20337-.67283.02408-.06712.12308-.15856.18017-.15521a.29828.29828,0,0,1,.21674.14766,1.55724,1.55724,0,0,1,.0883.45471c.0223.31041.01427.6225.04906.93123.0107.0948.11773.18289.182.271.08474-.07047.20069-.12584.24529-.21477.13111-.2542.22833-.5235.35053-.78274.11238-.23994.17928-.24413.3425-.04027a.967.967,0,0,0,.858.45975c.37461-.02685.42188-.00084.561.32719.23814.55958.44061,1.13006.685,1.68628.116.26511.29345.50673.43349.76177a.30142.30142,0,0,1,.04727.20638,15.10993,15.10993,0,0,0-.64933,4.62093c-.01517,1.44719.01516,2.89438-.03746,4.33905a4.24447,4.24447,0,0,1-1.13812,3.10327,2.3169,2.3169,0,0,0,.35232-.13256,4.74515,4.74515,0,0,0,1.46456-1.15355,12.53864,12.53864,0,0,0,2.05057-3.45731c.42724-.98828.858-1.97573,1.30669-2.95562a3.90859,3.90859,0,0,1,.46291-.67871c.04014-.052.15877-.11158.20426-.08976a.27841.27841,0,0,1,.14092.193,2.53829,2.53829,0,0,1,.01517.48659,10.51156,10.51156,0,0,0,.03835,2.42037.88816.88816,0,0,1,.02586.375,9.14635,9.14635,0,0,1-1.46456,3.11082c-.0223.02936-.03657.06544-.08295.14849a2.67268,2.67268,0,0,0,1.14436-.91361c.281-.37837.52713-.78023.80453-1.198.11684.448.22922.87922.34161,1.31044A1.30844,1.30844,0,0,1,74.9143,29.04137Zm.58332,6.47417a16.356,16.356,0,0,1-4.52212,2.6989A38.36235,38.36235,0,0,1,64.055,40.34118c-.84823.18541-1.70182.34564-2.608.52854.36481-.42535.68769-.80623,1.01949-1.18292a.27587.27587,0,0,1,.15876-.05957,16.01559,16.01559,0,0,0,4.2929-1.04533,25.97724,25.97724,0,0,0,8.3423-5.40115.54427.54427,0,0,0,.05619-.07131.7277.7277,0,0,0-.20693.10235,58.72315,58.72315,0,0,1-6.37825,3.66788,21.95768,21.95768,0,0,1-4.42223,1.69552c-.36659.08809-.7412.14682-1.17022.229.05976-.09564.08295-.13087.10435-.16779.48879-.80371,1.02663-1.58813,1.45119-2.422A3.395,3.395,0,0,1,65.804,34.96771a34.29988,34.29988,0,0,1,5.6977-3.15361.89815.89815,0,0,1,.10436-.01594,7.21246,7.21246,0,0,1-2.78642,2.8432,8.06538,8.06538,0,0,0,.99362-.19716,7.74822,7.74822,0,0,0,2.62854-1.46228c.96508-.75757,1.89894-1.55542,2.87739-2.30208a8.69732,8.69732,0,0,1,1.6269-1.0252,14.48541,14.48541,0,0,1,1.94532-.61159,4.82645,4.82645,0,0,1,.59224-.10067,8.715,8.715,0,0,1-.22387,1.04784A13.10024,13.10024,0,0,1,75.49762,35.51554Zm-12.026,16.58183a8.20164,8.20164,0,0,1-1.52164.63005,11.93347,11.93347,0,0,1-3.31891.30957c-.792-.00167-1.58408-.01174-2.37523-.00335a3.88883,3.88883,0,0,0-.59135.0948c-.00089.0344-.00268.06879-.00357.104.17036.06124.33626.13591.51019.18289.55122.14766,1.10511.28021,1.65544.42451a2.42006,2.42006,0,0,1,.31039.13255l-.0107.06041a1.53839,1.53839,0,0,1-.21853.08054c-1.106.20554-2.20755.45722-3.32336.60656a39.15044,39.15044,0,0,0-5.59156,1.08476,1.49915,1.49915,0,0,1-.48789.05453q-2.77482-.18-5.54964-.37249a38.257,38.257,0,0,0-6.41393.04614,28.92874,28.92874,0,0,0-7.0472,1.60826,37.72238,37.72238,0,0,0-9.0059,4.86255c-.04727.03356-.09187.07383-.13825.1099a.70692.70692,0,0,0,.22923-.0906,52.06279,52.06279,0,0,1,7.92666-3.69054,33.883,33.883,0,0,1,7.24432-1.75676,41.727,41.727,0,0,1,5.41763-.26427c2.02648.01007,4.05564,0,6.08213-.00084.02675,0,.05262.00336.08205.00588l-.01159.02684c-.04817.01846-.09633.03859-.14539.05621a22.54151,22.54151,0,0,0-5.09743,2.5848,6.3,6.3,0,0,1-1.5261.77016c-.42189.15017-.84645.297-1.27726.42451a57.43007,57.43007,0,0,1-6.77516,1.36581c-1.87485.318-3.74882.64431-5.60761,1.03023a17.95182,17.95182,0,0,0-4.85036,1.7039A8.21563,8.21563,0,0,0,17.477,70.56348c-.066.44045-.10347.88677-.15074,1.28192-.091-.15941-.19-.35236-.30683-.53693A12.07718,12.07718,0,0,1,15.12233,66.258a7.02909,7.02909,0,0,1,2.34937-6.32232.95859.95859,0,0,0,.18017-.26175c.27293-.52015.49859-1.0663.81612-1.55877A11.13937,11.13937,0,0,1,22.08837,54.777a27.37257,27.37257,0,0,1,6.1508-2.68632,82.72728,82.72728,0,0,1,10.40535-2.42121c2.86134-.51763,5.72892-1.01429,8.58937-1.53695a26.47683,26.47683,0,0,0,6.45585-1.93378,25.1836,25.1836,0,0,0,6.983-4.563.4837.4837,0,0,1,.297-.104,27.11879,27.11879,0,0,0,4.02174-.39095A27.70336,27.70336,0,0,0,75.23182,37.107c.05084-.031.10525-.05453.19-.10319-.01873.10487-.02676.16779-.04282.2282a20.09955,20.09955,0,0,1-1.04535,3.20478A23.02624,23.02624,0,0,1,63.47162,52.09737ZM93.37385,78.7231a20.32953,20.32953,0,0,1-.46916,2.48581A3.24872,3.24872,0,0,1,90.44918,83.688a6.71388,6.71388,0,0,1-1.82847.23826,15.69679,15.69679,0,0,1-3.59362-.45639,9.22072,9.22072,0,0,1-2.78463-1.07134,3.44558,3.44558,0,0,1-1.65276-2.073,4.03965,4.03965,0,0,1-.00446-1.7081.47271.47271,0,0,1,.36569-.40857,7.78416,7.78416,0,0,0,4.42223-3.688.66147.66147,0,0,1,.57084-.38507,4.75231,4.75231,0,0,1,2.68652.35907,1.79961,1.79961,0,0,0,1.626-.005,3.89167,3.89167,0,0,0,.63238-.36746c.24439-.17534.46648-.3792.73674-.60236a.71854.71854,0,0,0,.06333.09731A6.297,6.297,0,0,1,93.37385,78.7231ZM79.01364,82.45475a3.27162,3.27162,0,0,1,.41654.32551A11.98626,11.98626,0,0,0,83.39841,85.053a14.36134,14.36134,0,0,0,4.086.745,10.2628,10.2628,0,0,0,3.07719-.21394c.68679-.17617,1.34593-.44212,2.0247-.65186a.63747.63747,0,0,1,.46113-.005c.165.12.041.31041-.01962.46981a.16132.16132,0,0,1-.0116.01762,6.15383,6.15383,0,0,1-1.97029,2.18462,7.42827,7.42827,0,0,1-5.09118,1.03107,1.33362,1.33362,0,0,0-.79918.14933c-.11417.06125-.18463.1938-.27561.29531.017.01762.033.03776.04906.05538.06511-.00671.12933-.01762.19444-.01846a6.67008,6.67008,0,0,1,1.00967-.01762,1.28112,1.28112,0,0,1,.95705,2.0462.85213.85213,0,0,1-1.56892-.21058.93131.93131,0,0,1-.0544-.24917c-.03925-.31964-.06422-.3641-.41386-.35319a8.66929,8.66929,0,0,0-.9847.104.65178.65178,0,0,1-.79829-.45723,1.01317,1.01317,0,0,1,.08384-.8658c.16858-.29027.38265-.55454.56728-.82049-.49414-.1938-1.03732-.36914-1.54216-.61579a6.49932,6.49932,0,0,1-3.73544-4.39609,2.207,2.207,0,0,1-.06333-.6116C78.59,82.37421,78.76122,82.29618,79.01364,82.45475Zm1.00789-2.53783a10.09744,10.09744,0,0,0,.43438,1.25339,4.14948,4.14948,0,0,0,2.18257,1.89435,14.48888,14.48888,0,0,0,6.98477,1.19215,3.85487,3.85487,0,0,0,3.37866-2.02187c.00267-.005.01159-.00839.03835-.02852a1.18712,1.18712,0,0,1,.76261.98324.86792.86792,0,0,1-.51465.93879,8.81689,8.81689,0,0,1-1.51362.64683,13.3457,13.3457,0,0,1-6.71629.10654,11.99117,11.99117,0,0,1-4.66662-2.09569,4.417,4.417,0,0,1-1.33345-1.45306.96941.96941,0,0,1-.13379-.48156A1.17126,1.17126,0,0,1,80.02153,79.91692ZM9.42731,69.27234a21.5758,21.5758,0,0,1-2.74449-6.56646,27.62683,27.62683,0,0,1,.35766-4.49173c.0553-.34565.12844-.68878.19177-1.03359a.39388.39388,0,0,1,.1106.19212c.26669.83308.49859,1.6779.80364,2.49839a39.1034,39.1034,0,0,0,7.06415,11.69915,1.41293,1.41293,0,0,1,.25866.43877,18.099,18.099,0,0,0,2.806,5.19142c-1.354-.5428-2.897-.73828-4.73441-2.72743,2.25749,4.09491,7.60556,5.71744,7.60556,5.71744a25.65709,25.65709,0,0,0,10.27512,5.15031c.30951.0797.62258.14346.93565.21393a.63061.63061,0,0,0-.2221-.11577,28.20465,28.20465,0,0,1-7.86689-4.06555,19.01075,19.01075,0,0,1-6.54415-8.24519,1.35781,1.35781,0,0,1-.06422-1.06463c.0999-.25168.15163-.51931.23458-.77687a11.21412,11.21412,0,0,1,3.20028-5.07983,13.07578,13.07578,0,0,1,5.315-2.70729,50.2194,50.2194,0,0,1,7.247-1.19383c1.41194-.17282,2.81674-.38256,4.22422-.58474.37818-.05286.7519-.14095,1.15417-.219a.89228.89228,0,0,1-.05441.08473A16.8832,16.8832,0,0,0,36.23808,65.419a.4334.4334,0,0,1-.24082.20051,20.02223,20.02223,0,0,1-1.96316.54783c-.98916.18541-2.00062.25672-2.98977.43961-5.30436.9908-6.93928,3.6637-6.9152,3.63936,1.61084-1.6091,4.18854-2.063,4.86909-2.28613a15.16979,15.16979,0,0,1,4.89942-.64515c.487.00671.9731.03356,1.47437.052a17.81706,17.81706,0,0,0,.72782,13.45423.8515.8515,0,0,0-.03924-.24078,20.15422,20.15422,0,0,1-.66093-8.61349,15.01711,15.01711,0,0,1,4.91725-9.04387,24.10459,24.10459,0,0,1,7.04275-4.28367,46.04633,46.04633,0,0,1,7.63945-2.25258c1.95869-.44381,3.92542-.87922,5.85914-1.41531a17.53449,17.53449,0,0,0,6.933-3.62006,7.12436,7.12436,0,0,0,.87678-.85657,15.85874,15.85874,0,0,1,6.26051-4.69812,5.0747,5.0747,0,0,1,.87321-1.58645,10.278,10.278,0,0,1,2.20309-1.99166A2.187,2.187,0,0,1,78.837,41.91a.49753.49753,0,0,1,.61366.37,1.85526,1.85526,0,0,1,.06511.24581,1.77048,1.77048,0,0,1,.50127.26091,3.42388,3.42388,0,0,1,.322.26427,4.932,4.932,0,0,1,1.05427,1.52437.29474.29474,0,0,0,.26669.18541c.31307.03859.627.0797.93653.13591a11.02974,11.02974,0,0,1,9.319,9.68819,6.937,6.937,0,0,0,.20158,1.38426,14.3477,14.3477,0,0,0,.7635,1.60491c.22923.469.48075.92872.67876,1.41027a2.2046,2.2046,0,0,1,.07047,1.52354c-.05441.17785-.165.22483-.31218.13842-.20693-.12248-.39335-.276-.59046-.41444a6.38365,6.38365,0,0,0-.72336-.495.50979.50979,0,0,0-.64041.11662,1.33063,1.33063,0,0,1,.11238.08389c.51732.43374,1.03643.86328,1.54573,1.30541a.32262.32262,0,0,1,.099.2391,2.63814,2.63814,0,0,1-.80542,1.80038,2.55135,2.55135,0,0,1-2.42428.75925c-.025.34145-.04995.40018-.25867.50589A9.09777,9.09777,0,0,1,85.28844,65.617a6.47042,6.47042,0,0,0-3.15568.83894,4.41746,4.41746,0,0,1-.96865.38844,14.83869,14.83869,0,0,1-3.24665.3683c-.09008.00167-.17839.00671-.26758.0109a.30066.30066,0,0,0,.16858.09061,9.253,9.253,0,0,0,2.65262.15772,2.182,2.182,0,0,1,.86607.01762c.73674.28189,1.45118.61914,2.16028.96227a.70589.70589,0,0,0,.5753.07215c.45043-.15856.90264-.31544,1.34147-.49917a5.584,5.584,0,0,1,2.91842-.49163,4.23388,4.23388,0,0,1,1.6046.47149,1.00612,1.00612,0,0,1,.59492.802.27586.27586,0,0,0,.10258.15353c.132.11493.27828.21812.41118.33222a1.4087,1.4087,0,0,1,.51019,1.26262c-.04193.41947-.17393.48911-.56193.3037a.5293.5293,0,0,0-.57886-.021c.24885.14934.49235.28357.72514.43458a.992.992,0,0,1,.46024.93878,2.21133,2.21133,0,0,1-2.5661,1.80374,1.33025,1.33025,0,0,1-.94011-.56629.215.215,0,0,0-.16054-.08976,5.94637,5.94637,0,0,0-.91067.07634,4.19607,4.19607,0,0,1-1.62957.13759c-.256-.04615-.50841-.11242-.77331-.16947a5.20646,5.20646,0,0,1-1.00254,1.82639,8.2944,8.2944,0,0,1-4.0494,2.558,14.66258,14.66258,0,0,1-6.3515.42367,7.68611,7.68611,0,0,1-6.463-4.73084,21.02042,21.02042,0,0,1-.6636-2.115,14.61863,14.61863,0,0,0-1.45475-3.26519A10.06124,10.06124,0,0,0,60.48185,64.174a10.33752,10.33752,0,0,0-6.45674-.83811c-.42634.07131-.84555.1745-1.31739.27434.82148.04614,1.57695.06208,2.32528.13339a13.7437,13.7437,0,0,1,5.81276,1.84317,8.91139,8.91139,0,0,1,4.35,5.25266,18.31093,18.31093,0,0,0,1.46545,3.62762,8.84833,8.84833,0,0,0,1.50113,2.16449A8.16474,8.16474,0,0,0,72.00391,78.682c.44954.11829.89551.24917,1.3388.3834a.679.679,0,0,1,.44329.422,3.0746,3.0746,0,0,1,.18285,1.83562,5.41167,5.41167,0,0,1-1.40926,2.57725,10.01025,10.01025,0,0,1-2.08179,1.59149,10.6396,10.6396,0,0,0-1.04356.74247,1.0785,1.0785,0,0,0-.44151.90019c.03121.64011.07135.74163.74922.52937.10614-.03356.21139-.073.31486-.11577.55389-.224,1.10511-.4522,1.66168-.67116a5.554,5.554,0,0,1,3.31533-.318,3.2302,3.2302,0,0,1,2.55273,2.172.82632.82632,0,0,1-.03746.72233.52344.52344,0,0,1-.36659.21813c-.11506.00335-.25063-.12-.34518-.21645-.058-.0604-.05619-.17283-.08205-.26175a1.55236,1.55236,0,0,0-.82326-1.089,1.87061,1.87061,0,0,0-.29256-.08138,2.74724,2.74724,0,0,1,.93921,2.18211A1.11651,1.11651,0,0,1,75.31211,91.236c-.20158-.01091-.3434-.09984-.36569-.28441a6.57135,6.57135,0,0,1-.02141-.67619,6.71584,6.71584,0,0,0-.02676-.80539,1.01733,1.01733,0,0,0-.78758-.8465.83381.83381,0,0,0-.61633.06544.912.912,0,0,1,.68412.37753,3.162,3.162,0,0,1,.33983.73575,1.17673,1.17673,0,0,1-.4647,1.4237,2.22023,2.22023,0,0,1-.86875.25336,5.44192,5.44192,0,0,1-1.87129-.22064,5.392,5.392,0,0,0-1.13365-.13591,6.45948,6.45948,0,0,0-1.073.13,36.3365,36.3365,0,0,1-6.52007.18625c-2.37523-.02768-4.75046-.01426-7.12569-.01594q-6.37781,0-12.75918-.00168c-1.75622,0-3.51334.01678-5.26957.00588a30.54765,30.54765,0,0,1-7.15959-.849c-8.922-2.19469-15.5991-6.7376-19.99993-14.35274A26.68538,26.68538,0,0,1,6.83534,65.50041C6.78806,65.06417,9.45317,69.7304,9.42731,69.27234Z\" />\n    <path class=\"cls-2\" d=\"M79.1849,49.48908a2.968,2.968,0,0,1,.07046-3.55547c.62436-1.07217,2.28336-.11829,2.05859-1.31547a5.20932,5.20932,0,0,0-1.46813-2.43127c-.264-.29447-.41118-.58391-.801-.50925a2.60856,2.60856,0,0,0-.982.43122,12.71177,12.71177,0,0,0-2.71595,2.45645c-1.37626,1.72739-.809,2.77524.80274,4.15279A5.97436,5.97436,0,0,0,79.1849,49.48908Z\" />\n    <path class=\"cls-6\" d=\"M77.69268,43.79178a9.43041,9.43041,0,0,1,1.6599-1.20641c.3425-.2131-.677,2.40526-.974,3.10411-.974,2.28949.30237,3.70815-.049,3.53281a4.35947,4.35947,0,0,1-1.95245-2.56718A4.44637,4.44637,0,0,1,77.69268,43.79178Z\" />\n    <path class=\"cls-36\" d=\"M78.87628,49.349a2.96412,2.96412,0,0,1,.07136-3.55462,4.71138,4.71138,0,0,0,.68769-3.34993,2.58463,2.58463,0,0,0-.099-.3985.61278.61278,0,0,0-.75725-.46058,2.73315,2.73315,0,0,0-1.02573.38172,12.71147,12.71147,0,0,0-2.71595,2.45644c-1.05606,1.3247-.94011,2.22909-.14,3.23331a.811.811,0,0,0,.66539.33055c.38175.06795.45935-.43206.338-.63425a3.34352,3.34352,0,0,1-.4977-1.29953,3.50531,3.50531,0,0,1,1.10868-2.55795,7.84287,7.84287,0,0,1,2.6776-1.83311,6.17774,6.17774,0,0,1-.50306,2.89689c-.33358.865-1.34326,2.443-1.08994,3.47158a3.23648,3.23648,0,0,0,.73317,1.193C78.70682,49.46391,78.87628,49.349,78.87628,49.349Z\" />\n    <path class=\"cls-39\" d=\"M33.4035,66.66321a.547.547,0,0,1-.27472-.04447A.66717.66717,0,0,1,33.4035,66.66321Z\" />\n    <path class=\"cls-3\" d=\"M79.51224,79.23989c.875-1.25,1.8588-1.67286,2.97015-2.657,1.057-.93375,1.86861-2.06046,2.9211-2.97743a18.42661,18.42661,0,0,0,2.59643.07131c.60474,1.4044,3.541.06795,3.80947-.83811l.38977.54951c.84645,1.568-2.1897,1.67287-3.91828,1.51011-1.213-.11326-6.44871,1.18124-6.27657,7.53292-.58957.85153-1.97832.02013-1.9801,1.13007-.00089,1.13593.01873,3.13934,1.06229,3.86252-.29879.9908-1.33612-.05705-1.62243-.45387a11.279,11.279,0,0,1-1.76336-3.51436C77.34929,81.6569,78.55519,80.60654,79.51224,79.23989Z\" />\n</svg>",
    "palette": [
      "#FAA100",
      "#E65271",
      "#E65270",
      "#F6E8A0"
    ]
  },
  {
    "id": "gemini",
    "slug": "gemini",
    "name": "Gemini",
    "enName": "Gemini",
    "svgFile": "gemini.svg",
    "category": "ai",
    "categoryName": "人工智能与大模型",
    "brandColor": "#9168C0",
    "description": "Gemini（Gemini）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Gemini",
      "Gemini",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "人工智能与大模型",
      "gemini"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: url(#a);\n        stroke-width: 0px;\n      }\n    </style>\n    <radialGradient id=\"a\" data-name=\"a\" cx=\"-264.88\" cy=\"924.65\" fx=\"-264.88\" fy=\"924.65\" r=\"3.21\" gradientTransform=\"translate(-63221.36 211686.12) rotate(18.68) scale(29.8 -238.74)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\".07\" stop-color=\"#9168c0\"/>\n      <stop offset=\".34\" stop-color=\"#5684d1\"/>\n      <stop offset=\".67\" stop-color=\"#1ba1e3\"/>\n    </radialGradient>\n  </defs>\n  <path class=\"cls-1\" d=\"M50,95c0-6.23-1.2-12.08-3.6-17.55-2.32-5.47-5.51-10.24-9.56-14.29-4.05-4.05-8.81-7.24-14.29-9.56-5.47-2.4-11.32-3.6-17.55-3.6,6.23,0,12.08-1.16,17.55-3.49,5.47-2.4,10.24-5.62,14.29-9.68,4.05-4.05,7.24-8.81,9.56-14.29,2.4-5.47,3.6-11.32,3.6-17.55,0,6.23,1.16,12.08,3.49,17.55,2.4,5.47,5.62,10.24,9.67,14.29,4.05,4.05,8.81,7.27,14.29,9.68,5.47,2.32,11.32,3.49,17.55,3.49-6.23,0-12.08,1.2-17.55,3.6-5.47,2.32-10.24,5.51-14.29,9.56s-7.27,8.81-9.67,14.29c-2.32,5.47-3.49,11.32-3.49,17.55Z\"/>\n</svg>",
    "palette": [
      "#9168C0",
      "#5684D1",
      "#1BA1E3"
    ]
  },
  {
    "id": "gitee",
    "slug": "gitee",
    "name": "码云",
    "enName": "Gitee",
    "svgFile": "gitee.svg",
    "category": "dev",
    "categoryName": "编程语言与开发",
    "brandColor": "#C71D23",
    "description": "码云（Gitee）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "码云",
      "Gitee",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "编程语言与开发",
      "gitee"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill-rule:evenodd;clip-rule:evenodd;fill:#C71D23;}\n\t.st1{fill-rule:evenodd;clip-rule:evenodd;fill:#FFFFFF;}\n</style>\n<g id=\"gitee\">\n\t<circle id=\"Combined-Shape\" class=\"st0\" cx=\"50\" cy=\"50\" r=\"45\"/>\n\t<path id=\"G\" class=\"st1\" d=\"M72.8,45H47.2C46,45,45,46,45,47.2l0,5.6c0,1.2,1,2.2,2.2,2.2c0,0,0,0,0,0l15.6,0c1.2,0,2.2,1,2.2,2.2\n\t\tc0,0,0,0,0,0v0.6l0,0v0.6c0,3.7-3,6.7-6.7,6.7H37.2C36,65,35,64,35,62.8l0-21.1c0-3.7,3-6.7,6.7-6.7c0,0,0,0,0,0h31.1\n\t\tc1.2,0,2.2-1,2.2-2.2l0-5.6c0-1.2-1-2.2-2.2-2.2c0,0,0,0,0,0H41.7C32.5,25,25,32.5,25,41.7v31.1c0,1.2,1,2.2,2.2,2.2H60\n\t\tc8.3,0,15-6.7,15-15V47.2C75,46,74,45,72.8,45z\"/>\n</g>\n</svg>",
    "palette": [
      "#C71D23"
    ]
  },
  {
    "id": "github",
    "slug": "github",
    "name": "GitHub",
    "enName": "GitHub",
    "svgFile": "github.svg",
    "category": "dev",
    "categoryName": "编程语言与开发",
    "brandColor": "#24292F",
    "description": "GitHub（GitHub）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "GitHub",
      "GitHub",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "编程语言与开发",
      "github"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#24292E;}\n</style>\n<g id=\"github\">\n\t<path class=\"st0\" d=\"M50,6.1c-24.9,0-45,20.1-45,45C5,71,17.9,87.8,35.8,93.8c2.3,0.4,3.1-1,3.1-2.1c0-1.1-0.1-4.6-0.1-8.4\n\t\tc-11.3,2.1-14.2-2.8-15.1-5.3c-0.5-1.3-2.7-5.3-4.6-6.4c-1.6-0.8-3.8-2.9-0.1-3c3.5-0.1,6.1,3.3,6.9,4.6c4,6.8,10.5,4.9,13.1,3.7\n\t\tc0.4-2.9,1.6-4.9,2.9-6c-10-1.1-20.5-5-20.5-22.2c0-4.9,1.7-8.9,4.6-12.1c-0.5-1.1-2-5.7,0.4-11.9c0,0,3.8-1.2,12.4,4.6\n\t\tc3.6-1,7.4-1.5,11.3-1.5c3.8,0,7.7,0.5,11.3,1.5c8.6-5.8,12.4-4.6,12.4-4.6c2.5,6.2,0.9,10.8,0.4,11.9c2.9,3.1,4.6,7.1,4.6,12.1\n\t\tC78.8,66,68.3,69.8,58.3,71c1.6,1.4,3,4.1,3,8.3c0,6-0.1,10.9-0.1,12.4c0,1.2,0.8,2.6,3.1,2.1C82.7,87.6,95,70.4,95,51.1\n\t\tC95,26.2,74.9,6.1,50,6.1z\"/>\n</g>\n</svg>",
    "palette": [
      "#24292F",
      "#24292E"
    ],
    "darkSvgFile": "github_on_dark.svg",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#CCCCCC;}\n</style>\n<g id=\"github_on_dark\">\n\t<path class=\"st0\" d=\"M50,6.1c-24.9,0-45,20.1-45,45C5,71,17.9,87.8,35.8,93.8c2.2,0.4,3.1-1,3.1-2.1c0-1.1-0.1-4.6-0.1-8.4\n\t\tc-11.3,2.1-14.2-2.8-15.1-5.3c-0.5-1.3-2.7-5.3-4.6-6.4c-1.6-0.8-3.8-2.9-0.1-3c3.5-0.1,6.1,3.3,6.9,4.6c4,6.8,10.5,4.9,13.1,3.7\n\t\tc0.4-2.9,1.6-4.9,2.9-6c-10-1.1-20.5-5-20.5-22.2c0-4.9,1.7-8.9,4.6-12.1c-0.5-1.1-2-5.7,0.4-11.9c0,0,3.8-1.2,12.4,4.6\n\t\tc3.6-1,7.4-1.5,11.2-1.5c3.8,0,7.7,0.5,11.2,1.5c8.6-5.8,12.4-4.6,12.4-4.6c2.5,6.2,0.9,10.8,0.4,11.9c2.9,3.1,4.6,7.1,4.6,12.1\n\t\tC78.8,66,68.3,69.8,58.3,71c1.6,1.4,3,4.1,3,8.3c0,6-0.1,10.9-0.1,12.4c0,1.2,0.8,2.6,3.1,2.1C82.7,87.6,95,70.4,95,51.1\n\t\tC95,26.2,74.9,6.1,50,6.1z\"/>\n</g>\n</svg>"
  },
  {
    "id": "github_on_dark",
    "slug": "github_on_dark",
    "name": "GitHub（暗色模式）",
    "enName": "Github_on_dark",
    "svgFile": "github_on_dark.svg",
    "darkSvgFile": "github_on_dark.svg",
    "category": "dev",
    "categoryName": "编程语言与开发",
    "brandColor": "#CCCCCC",
    "description": "GitHub（暗色模式）（Github_on_dark）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "GitHub（暗色模式）",
      "Github_on_dark",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "编程语言与开发",
      "github_on_dark"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#CCCCCC;}\n</style>\n<g id=\"github_on_dark\">\n\t<path class=\"st0\" d=\"M50,6.1c-24.9,0-45,20.1-45,45C5,71,17.9,87.8,35.8,93.8c2.2,0.4,3.1-1,3.1-2.1c0-1.1-0.1-4.6-0.1-8.4\n\t\tc-11.3,2.1-14.2-2.8-15.1-5.3c-0.5-1.3-2.7-5.3-4.6-6.4c-1.6-0.8-3.8-2.9-0.1-3c3.5-0.1,6.1,3.3,6.9,4.6c4,6.8,10.5,4.9,13.1,3.7\n\t\tc0.4-2.9,1.6-4.9,2.9-6c-10-1.1-20.5-5-20.5-22.2c0-4.9,1.7-8.9,4.6-12.1c-0.5-1.1-2-5.7,0.4-11.9c0,0,3.8-1.2,12.4,4.6\n\t\tc3.6-1,7.4-1.5,11.2-1.5c3.8,0,7.7,0.5,11.2,1.5c8.6-5.8,12.4-4.6,12.4-4.6c2.5,6.2,0.9,10.8,0.4,11.9c2.9,3.1,4.6,7.1,4.6,12.1\n\t\tC78.8,66,68.3,69.8,58.3,71c1.6,1.4,3,4.1,3,8.3c0,6-0.1,10.9-0.1,12.4c0,1.2,0.8,2.6,3.1,2.1C82.7,87.6,95,70.4,95,51.1\n\t\tC95,26.2,74.9,6.1,50,6.1z\"/>\n</g>\n</svg>",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#CCCCCC;}\n</style>\n<g id=\"github_on_dark\">\n\t<path class=\"st0\" d=\"M50,6.1c-24.9,0-45,20.1-45,45C5,71,17.9,87.8,35.8,93.8c2.2,0.4,3.1-1,3.1-2.1c0-1.1-0.1-4.6-0.1-8.4\n\t\tc-11.3,2.1-14.2-2.8-15.1-5.3c-0.5-1.3-2.7-5.3-4.6-6.4c-1.6-0.8-3.8-2.9-0.1-3c3.5-0.1,6.1,3.3,6.9,4.6c4,6.8,10.5,4.9,13.1,3.7\n\t\tc0.4-2.9,1.6-4.9,2.9-6c-10-1.1-20.5-5-20.5-22.2c0-4.9,1.7-8.9,4.6-12.1c-0.5-1.1-2-5.7,0.4-11.9c0,0,3.8-1.2,12.4,4.6\n\t\tc3.6-1,7.4-1.5,11.2-1.5c3.8,0,7.7,0.5,11.2,1.5c8.6-5.8,12.4-4.6,12.4-4.6c2.5,6.2,0.9,10.8,0.4,11.9c2.9,3.1,4.6,7.1,4.6,12.1\n\t\tC78.8,66,68.3,69.8,58.3,71c1.6,1.4,3,4.1,3,8.3c0,6-0.1,10.9-0.1,12.4c0,1.2,0.8,2.6,3.1,2.1C82.7,87.6,95,70.4,95,51.1\n\t\tC95,26.2,74.9,6.1,50,6.1z\"/>\n</g>\n</svg>",
    "palette": [
      "#CCCCCC"
    ]
  },
  {
    "id": "gitlab",
    "slug": "gitlab",
    "name": "GitLab",
    "enName": "GitLab",
    "svgFile": "gitlab.svg",
    "category": "dev",
    "categoryName": "编程语言与开发",
    "brandColor": "#FCA326",
    "description": "GitLab（GitLab）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "GitLab",
      "GitLab",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "编程语言与开发",
      "gitlab"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .c {\n        fill: #fca326;\n      }\n\n      .c, .d, .e {\n        stroke-width: 0px;\n      }\n\n      .d {\n        fill: #fc6d26;\n      }\n\n      .e {\n        fill: #e24329;\n      }\n    </style>\n  </defs>\n  <path class=\"e\" d=\"M93.5,40.97l-.13-.32-12.25-31.97c-.25-.63-.69-1.16-1.26-1.52-1.17-.73-2.66-.64-3.75.2-.52.43-.9,1-1.09,1.65l-8.27,25.3h-33.49l-8.27-25.3c-.18-.65-.56-1.23-1.09-1.65-1.08-.85-2.58-.93-3.75-.2-.57.36-1.01.89-1.26,1.52l-12.27,31.95-.12.32c-3.62,9.47-.55,20.19,7.54,26.29l.04.03.11.08,18.66,13.97,9.23,6.99,5.62,4.25c1.35,1.03,3.22,1.03,4.57,0l5.62-4.25,9.23-6.99,18.77-14.06.05-.04c8.07-6.1,11.14-16.81,7.54-26.26Z\"/>\n  <path class=\"d\" d=\"M93.5,40.97l-.13-.32c-5.97,1.23-11.59,3.75-16.47,7.4l-26.9,20.34c9.16,6.93,17.14,12.95,17.14,12.95l18.77-14.06.05-.04c8.08-6.1,11.16-16.82,7.54-26.28Z\"/>\n  <path class=\"c\" d=\"M32.86,81.34l9.23,6.99,5.62,4.25c1.35,1.03,3.22,1.03,4.57,0l5.62-4.25,9.23-6.99s-7.98-6.04-17.15-12.95c-9.16,6.91-17.14,12.95-17.14,12.95Z\"/>\n  <path class=\"d\" d=\"M23.09,48.05c-4.87-3.66-10.5-6.19-16.47-7.42l-.12.32c-3.62,9.47-.55,20.19,7.54,26.29l.04.03.11.08,18.66,13.97s7.97-6.02,17.14-12.95l-26.91-20.32Z\"/>\n</svg>",
    "palette": [
      "#FCA326",
      "#FC6D26",
      "#E24329"
    ]
  },
  {
    "id": "google",
    "slug": "google",
    "name": "Google",
    "enName": "Google",
    "svgFile": "google.svg",
    "category": "platform",
    "categoryName": "主流互联网平台",
    "brandColor": "#4285F4",
    "description": "Google（Google）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Google",
      "Google",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "主流互联网平台",
      "google"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<g id=\"google\">\n\t<path fill=\"#FBBC05\" d=\"M24.4,50c0-2.9,0.5-5.7,1.3-8.4L10.6,30.1C7.7,36.1,6,42.8,6,50s1.7,13.9,4.6,19.9l15.1-11.6C24.9,55.7,24.4,52.9,24.4,50z\"/>\n\t<path fill=\"#EA4335\" d=\"M10.6,30.1l15.1,11.6C29.3,31,39.2,23.4,51,23.4c6.3,0,12.1,2.3,16.6,5.9l13.1-13.1C72.7,9.3,62.5,5,51,5C33.2,5,18,15.2,10.6,30.1z\"/>\n\t<path fill=\"#34A853\" d=\"M51,41.8v17.4h24.1c-2.3,11-11.7,17.4-24.1,17.4c-11.8,0-21.8-7.6-25.3-18.3L10.6,69.9C17.9,84.8,33.2,95,51,95c22.5,0,43-16.4,43-45c0-2.7-0.4-5.5-1-8.2H51z\"/>\n\t<path fill=\"#4285F4\" d=\"M51,41.8v17.4h24.1C74,65.1,70.7,69.7,66,72.7l14.4,11.1C88.6,76.1,94,64.7,94,50c0-2.7-0.4-5.5-1-8.2H51z\"/>\n</g>\n</svg>",
    "palette": [
      "#4285F4",
      "#FBBC05",
      "#EA4335",
      "#34A853"
    ]
  },
  {
    "id": "gxlib",
    "slug": "gxlib",
    "name": "广西壮族自治区图书馆",
    "enName": "Gxlib",
    "svgFile": "gxlib.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#9C332B",
    "description": "广西壮族自治区图书馆（Gxlib）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "广西壮族自治区图书馆",
      "Gxlib",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "gxlib"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#9C332B;}\n</style>\n<g id=\"gxlib\">\n\t<path class=\"st0\" d=\"M64.8,86.2c-0.2-1.5-0.2-1.5-1.8-1.5c-6.5,0.1-13,0.4-19.5,0.4c-6.6,0-13.2-0.3-19.8-0.3\n\t\tc-2.7,0-5.4,0.2-8.1,0.3c-1.1,0.1-2.5,2.1-2.5,3.6c0,0.5,0.1,0.9-0.2,1.5c-0.3-0.4-0.7-0.8-0.9-1.3c-1.2-3.8-2.4-7.5-3.6-11.3\n\t\tc-0.1-0.3,0.2-0.8,0.5-1.1c1-0.8,1.2-1.5,0-2.2c-1.4-0.7-1.5-1.9-1.8-3.3c-0.5-2.1,0-4.4-1.4-6.4c-0.3-0.4,0.5-1.5,0.8-2.3\n\t\tc0.2-0.4,0.5-0.8,0.5-1.2C6.8,59,6.3,57,6.2,54.9C6,52,6.1,49,6.2,46.1c0-0.6,0.1-1.2,0.4-1.7c1-1.7,1.1-1.7,0.1-3.4\n\t\tc1.8-2.2,1.8-3.1,0-5c1.5-1.7,1.5-3.7,1.1-5.7c-0.1-0.4-0.1-1.1,0.1-1.2c2.2-1.4,0.5-3,0.4-4.5c-0.1-0.9,0.5-1.9,0.9-2.9\n\t\tc0.2-0.4,0.7-0.8,0.7-1.2c0-1.6,0.2-2.9,2-3.4c0.2-0.1,0.4-0.8,0.3-1.2c-0.1-0.8-0.3-1.7-0.4-2.6c2.1,0.4,3.9,0.8,5.6,0.9\n\t\tc1.6,0.1,3.3,0,4.9-0.1c2.4,0,4.9,0,7.3,0c0.3,0,0.6,0,1,0c1.7-0.1,3.4-0.3,5-0.2c5.3,0.2,10.6,0.4,15.9-0.3\n\t\tc3.1-0.4,6.2-1.1,9.5,0.1c1.7,0.6,4,0.2,5.9-0.2c2.9-0.7,5.7-0.1,8.5,0c2.6,0.1,5.2,0.1,7.8,0c1.1-0.1,2.2-0.6,3.2-1.2\n\t\tc0.8-0.5,1.3-0.4,1.7,0.4c0.4,0.8,0.9,1.6,1.1,2.4c0.4,2.4,0.6,4.8,0.9,7.2c0.1,0.6,0.3,1.2,0.4,1.8c0.1,0.4,0.2,1.1,0.1,1.1\n\t\tc-0.4,0.2-1,0.3-1.5,0.2c-0.3-0.1-0.7-0.6-0.6-0.9c0.1-1.7-0.7-3-2-3.9c-0.4-0.3-1.1-0.4-1.6-0.3c-0.2,0-0.5,0.7-0.5,1.1\n\t\tc-0.2,3.1-1.5,4-4.5,3.2c-1.4-0.3-2.8-0.8-4.2-0.7c-1.6,0.1-2-0.8-2-2c-0.1-1.8-1.3-2.2-2.7-2.6c-1-0.3-1.4,0.1-1.4,1.1\n\t\tc-0.1,0.9-0.1,1.9-0.4,2.8c-0.2,0.6-0.9,1.2-1.4,1.3c-2.3,0.4-4.6,0.6-6.9,0.8c-1.1,0.1-1.8-0.1-1.7-1.4c0-0.1,0-0.2,0-0.3\n\t\tc-0.1-0.5-3.6-1.6-4.5-1.3c-1.1,0.3-1,1.2-0.9,2.1c0.1,2,0.2,4,0.1,6c0,0.4-1,0.7-1.6,1.1c-0.3-0.5-1-1.1-0.9-1.5\n\t\tc0.3-2.3-0.5-4.3-1.6-6.2c-0.3-0.6-1.1-1.1-1.8-1.2c-2.4-0.5-4.9-1-7.3-1.3c-1.2-0.1-2.5,0.2-3.7,0.1c-1.1,0-1.8-0.7-1.7-1.9\n\t\tc0-0.4-0.1-0.8-0.3-1.1c-0.5-0.6-1.1-1.7-1.5-1.6c-1.1,0.2-2.6,0.2-2.8,1.8c0,0.2-0.1,0.3-0.1,0.5c-0.2,0.7-0.2,2.1-0.5,2.1\n\t\tc-1.1,0.2-2.3,0.1-3.4,0c-1.1-0.1-2.1-0.5-3.2-0.7c-0.2,0-0.7,0.1-0.7,0.2c-0.4,1.4-1.5,0.8-2.4,1c-1.4,0.2-2.9,0.5-4.3,0.7\n\t\tc-0.9,0.1-1.4,0.4-1.1,1.3c0.2,0.8,0,2.1,1.4,2.1c1.8,0,3.6,0,5.3,0c1,0,2.1,0.2,3.1,0.2c0.7,0,1.5,0,2.2-0.2\n\t\tc1.4-0.2,3.5,1,3.8,2.4c0.1,0.4,0,0.9-0.2,1.2c-0.2,0.2-0.9,0.3-1.2,0.2c-1.4-0.9-2.8-0.7-4.3,0c-0.2,0.1-0.7,0.1-0.9,0\n\t\tc-1.3-0.9-2.5-0.5-3.8-0.1c-0.4,0.1-1,0.3-1.2,0.1c-2.2-1.6-4,0.8-6.1,0.7c-0.1,0-0.4,0.6-0.3,0.7c0.6,0.9,0.8,1.9,2.3,2.2\n\t\tc2.3,0.5,4.4,0.1,6.6,0.1c2.6,0,5.3,0.6,7.9,1.2c1.7,0.4,1.3,1.7,0.9,3c-0.4,1.3-1.1,1.3-2.3,1.2c-2.3-0.2-4.7-0.1-7-0.1\n\t\tc-0.4,0-0.8,0.2-1.1,0.1c-1.5-1-3-0.3-4.5-0.1c-1.1,0.1-1.3,0.5-1.2,1.9c0.3,3,2.7,2,4.1,2.5c1,0.3,1.6,0.7,1.6,1.6\n\t\tc0,1-0.3,2.1-0.8,2.9c-0.4,0.6-1.5,1-2.3,0.9c-1.7-0.1-2.2,0.9-2.7,2.2c-0.3,0.8-0.1,1.1,0.8,1.3c3.9,0.6,7.7,0,11.5-0.2\n\t\tc1-0.1,1.5-1.6,0.8-2.8c-0.4-0.6-0.9-1.2-1.6-1.5c-1-0.6-1.4-1.4-1.3-2.5c0.1-1.2,0.5-1.8,1.9-1.8c4.1-0.1,4.1-0.1,4.2,4\n\t\tc0.1,2.1,0.2,4.2,0.2,6.3c0,0.7-0.5,1.9-0.9,2c-1.2,0.1-2.3,1.6-3.7,0.2c-0.4-0.4-1.5-0.4-2.1-0.3c-1.5,0.3-2.9,1-4.3,1.2\n\t\tc-1.4,0.2-2.6,0.4-3.9,0.9c-1.9,0.6-2,2-2,3.4c0,2,0.4,4,0.4,6c0,2.2-0.3,4.4-0.4,6.7c-0.1,2.8,0.8,3.7,3.6,3.9\n\t\tc1.8,0.1,3.5,0.7,5.2-0.6c0.4-0.3,1.4,0,2,0.1c3.3,0.6,6.6-0.5,9.9-0.4c3.4,0,6.8,0,10.2-0.2c4-0.2,4-0.3,4-4.4c0-4.6,0-9.2,0-13.8\n\t\tc0-1.9-0.4-2.3-2.3-2.4c-1.9-0.1-3.9-0.5-5.8-0.6c-1,0-2.1,0.3-3.1,0.4c-2,0.2-3.1-0.6-3.2-2.6c-0.1-2.5,0-4.9,0-7.4\n\t\tc0-1.6,1.6-1.6,2.5-2.1c0.7-0.4,1.7-0.1,2.6-0.1c0.1,0,0.4,0.5,0.3,0.7c-0.5,1.3,0.2,3-1.5,3.8c-0.2,0.1-0.3,0.9-0.2,1.3\n\t\tc0.2,0.7,0,1.6,1.3,1.7c3.2,0.1,6.4,0.4,9.7,0.5c1,0,1.6-0.3,1.2-1.5c-0.1-0.4-0.2-0.8-0.2-1.3c-0.1-1-0.6-1.3-1.6-1.2\n\t\tc-1.7,0.2-3.9-1.7-4-3.3c0-0.3,0.5-0.9,0.9-0.9c1.1-0.1,2.1,0,3.2-0.1c2.1-0.1,2.6-0.9,1.6-2.8c-0.7-1.4,1.1-4.5,2.6-4.2\n\t\tc0.6,0.1,1.3,1,1.5,1.7c0.3,0.8,0.3,1.8,0.1,2.7c-0.4,1.9,0.7,3.4,1.3,5.1c0.1,0.2,0.2,0.4,0.4,0.5c1.6,0.4,3.2,1.1,4.9,1.2\n\t\tc2.1,0.2,4.2,0.1,6.2,0c1,0,1.4,0.4,1.4,1.4c0,2.5-0.8,3.3-3.2,3.3c-3.1,0.1-6.1,0.3-9.2,0.4c-1.2,0-2,0.3-2,1.6\n\t\tc0,1.4,0.8,2.4,2.2,2.4c2.3,0,4.7-0.1,7,0c1.2,0,2.5,0.4,3.7,0.5c1,0.1,2.1-0.1,3.1-0.2c0.4,0,0.9-0.3,1.2-0.2\n\t\tc1.5,0.8,2.9,0.7,4.4,0c0.6-0.3,1.5-0.2,2.2-0.1c1.2,0.1,2.5,0.4,3.7,0.6c0.9,0.1,1.2,0.4,0.8,1.5c-0.6,1.5-1.5,1.9-3,1.8\n\t\tc-2.2-0.1-4.4-0.2-6.6,0c-1.2,0.1-2.3,0.8-3.5,0.9c-2.2,0.1-4.4-0.2-6.5,0.1c-2.4,0.2-4.7-0.3-7.1-0.4c-0.8,0-1.8,0.5-2.3,1.1\n\t\tc-0.4,0.5,1.2,2.7,2,2.9c1.1,0.3,2.2,0.6,3.4,0.9c0.3,0.1,0.7,0.2,0.9,0.1c5-1.6,10.1-0.8,15.2-1c1.1,0,2.2,0,3.4,0\n\t\tc2.5,0.1,3.3,1.1,2.6,3.5c-0.5,1.8-1.5,2.2-3.3,2.2c-5.1-0.2-10.2-0.2-15.3-0.2c-2,0-4,0.1-6.1,0.2c-1,0-2.2-0.2-2.2,1.4\n\t\tc0,1.7,1.3,1.5,2.3,1.5c3,0.1,6,0.1,8.9,0.2c1.9,0.1,3.8,0.6,5.7,0.5C74,74.2,77.5,74,81,73.5c1.2-0.2,2.2-1.5,3.3-2.2\n\t\tc0.3-0.2,0.7-0.4,1-0.6c0.2,0.4,0.6,0.7,0.6,1.1c0.2,2.2,0.2,4.4,0.4,6.6c0,0.3,0.6,0.8,0.9,0.8c0.7,0,1.4-0.2,2-0.6\n\t\tc0.3-0.2,0.4-0.9,0.4-1.3c-0.1-3.6-0.1-7.2-0.5-10.8c-0.1-1.1-0.2-2.9-2.3-2.9c-0.2,0-0.7-0.9-0.7-1.3c0.1-1.7,0.3-3.4,0.5-5.1\n\t\tc0-0.4,0.1-0.7,0.1-1.1c0-2.7-1.3-4-4-4.1c-2.6,0-5.2,0-7.8,0c-1.9,0-2.3-0.4-2.1-2.3c0.4-2.4,0.4-2.4,2.8-2.5\n\t\tc3.3-0.2,6.5-0.4,9.8-0.7c0.4,0,0.9-0.4,1.1-0.7c1.1-3.1,2-6.2,2.1-9.5c0-0.6,0.7-1.2,1.1-1.8c0.5,0.4,1.1,0.7,1.6,1.1\n\t\tc0.5,0.4,0.9,1,1.1,1.6c0.2,0.6,0.2,1.4-0.1,1.8c-1.8,2.2-1.9,4.8,0.1,6.8c1.1,1.2,1.3,2.3,0.5,3.7c-0.6,1-0.2,1.8,0.4,2.9\n\t\tc0.7,1.2,0.8,3,0.8,4.5c-0.1,2.2-1.3,4.2-0.6,6.5c0.5,1.4,0.8,2.9,0.9,4.4c0,2.4-0.2,4.9-0.4,7.3c0,0.2,0,0.5-0.1,0.6\n\t\tc-1.6,1.2-0.8,2.9-1.1,4.4c-0.4,2.1-0.8,4.2-1.4,6.3c-0.3,1-0.8,1.2-1.7,0.3c-0.7-0.7-1.8-1.3-2.7-1.3c-4.5-0.1-9,0.1-13.5,0.1\n\t\tc-1.1,0-2.1-0.1-3.2,0C68.4,85.6,66.6,85.9,64.8,86.2z\"/>\n\t<path class=\"st0\" d=\"M81.4,88.8c-0.7,1.9-1.9,2-3.2,2.1c-0.9,0.1-1.9,0.2-2.7,0.7c-2.6,1.5-5.1,2.6-8.1,1.1\n\t\tc-0.2-0.1-0.6-0.2-0.7-0.1c-5.6,2.8-11.6,2.1-17.6,2.3c-0.9,0-1.8-0.7-2.6-1.2c-0.8-0.6-1.3-0.7-2.2,0.1c-1.7,1.6-4,1.6-5.9,0.2\n\t\tc-1.2-0.9-2.4-1.3-4.1-1.1c-1.9,0.3-4-0.3-6-0.5c-1.2-0.1-2.4-0.1-3.6-0.2c-0.3,0-0.6-0.1-0.7-0.2c-1.5-1.6-3.4-1.5-5.3-1.2\n\t\tc-0.5,0.1-1.5-0.3-1.6-0.6c-0.3-1,0.6-1,1.3-1.1c1.9-0.1,3.9-0.1,5.8-0.2c1.8,0,3.6,0,5.4,0c1,0,1.9,0.2,2.9,0.1\n\t\tc1.3-0.1,2.5-0.4,3.7-0.6c0.6-0.1,1.3-0.1,1.9,0c1.4,0.2,2.7,0.8,4.1,0.8c6.8-0.1,13.5-0.3,20.3-0.4c4.5,0,9,0.3,13.6,0.3\n\t\tC77.6,89.1,79.3,88.9,81.4,88.8z\"/>\n\t<path class=\"st0\" d=\"M78.9,8.9c-2.1,1-4.4,1-6.8,0.9c-2.5-0.2-5.1-0.1-7.6-0.1c-1.7,0-3.4,0.2-5.1,0.2c-4.1-0.1-8.2-0.3-12.3-0.3\n\t\tc-4.7,0-9.3,0.3-14,0.5c-1.2,0.1-2.2,0.1-2.8-1.2C29.8,8,29.9,7.5,31,7.3c0.4-0.1,1,0,1.2-0.2c1.2-1,2.2-1.6,3,0.4\n\t\tc0.1,0.2,0.9,0.3,1.1,0.1c3.2-3,7.1-2,10.8-2.2c3.3-0.2,6.7-0.6,10-0.4c2.8,0.1,5.8-0.1,8.4,1.8c1,0.8,2.7,1.5,4.3,0.6\n\t\tc0.3-0.1,0.8-0.1,1,0.1c1.7,1.6,3.7,0.8,5.6,0.7c0.8,0,1.5,0,2.3,0C78.9,8.5,78.9,8.7,78.9,8.9z\"/>\n\t<path class=\"st0\" d=\"M57.9,36.9c0-2.3-0.1-4,0.1-5.6c0-0.5,0.7-1.2,1.2-1.3c2.2-0.2,4.3-0.1,6.5-0.2c1.2,0,2.3,0.1,2.3,1.7\n\t\tc0,0.1,0,0.1,0,0.1c2.9,2.5,1.5,5.8,1.5,8.8c0,1.7-1.1,2.3-2.7,1.8c-0.9-0.2-1.9,0.1-2.9,0.1c-1.6,0-3.2,0-4.8-0.2\n\t\tc-0.4-0.1-0.9-1-0.9-1.5C57.9,39.2,58,37.7,57.9,36.9z\"/>\n\t<path class=\"st0\" d=\"M43.7,64.2c-1.8-0.1-3.6-0.4-5.4-0.3c-2.3,0.1-4.6,0.6-6.9,0.8c-3.1,0.3-6.3,0.4-9.4,0.6c-0.4,0-0.7,0-1.1,0.1\n\t\tc-2.6,0.4-3.9-1-3.4-3.7c0.2-0.9,0.6-1.3,1.6-1.4c4.2-0.3,8.3-0.8,12.5-1.1c2-0.1,4.1,0.3,6.2,0.3c1.7,0,3.4-0.2,5.1-0.3\n\t\tc1.1-0.1,2.1,1.3,1.8,2.4C44.3,62.4,44,63.1,43.7,64.2z\"/>\n\t<path class=\"st0\" d=\"M84,34.2c0,2.5,0,5,0,7.5c0,0.4-0.6,0.9-1,1.1c-0.5,0.2-1.2,0.1-1.7,0c-2-0.2-4-0.5-6-0.6\n\t\tc-0.9-0.1-1.2-0.4-1.3-1.2c-0.1-3.1-0.2-6.1-0.4-9.2c-0.1-1.5,0.4-1.9,2-1.8c2,0.2,4,0.1,6,0c1.6-0.1,2.4,0.4,2.7,2.1\n\t\tc0.1,0.7,0.2,1.5,0.2,2.2C84.3,34.2,84.1,34.2,84,34.2z\"/>\n\t<path class=\"st0\" d=\"M45.5,70.8c0,2.2-0.3,2.5-2.4,2.4c-0.1,0-0.2,0-0.3,0c-3.2-1-6.4-0.2-9.6-0.3c-1.5-0.1-3.1-0.7-4.6,0.1\n\t\tc-0.2,0.1-0.6-0.1-0.8-0.2c-1.5-1.4-3.6-1.3-5.2,0c-0.5,0.4-1.3,0.4-2,0.5c-0.5,0.1-0.9-0.1-1.4-0.1c-1.7,0.1-2-0.3-1.6-1.9\n\t\tc0-0.1,0-0.1,0-0.2c0.1-0.8,0-2,0.5-2.3c0.6-0.4,1.6,0.1,2.4,0c1-0.1,1.2,0.5,1.6,1.2c0.4,0.9,0.8,1.9,2.1,0.8\n\t\tc0.2-0.2,0.8,0,1.2-0.1c0.7-0.2,1.6-0.2,2-0.7c1-1,2.1-1.2,3.5-1.3c4.5-0.1,9-0.4,13.5-0.5c0.4,0,0.9,0.4,1,0.8\n\t\tC45.6,69.7,45.5,70.3,45.5,70.8z\"/>\n\t<path class=\"st0\" d=\"M38.4,38.5c-2.1,0.1-3.5-0.8-3.7-2.4c-0.1-0.5,0.2-1.3,0.6-1.5c2.1-0.9,4.3-1.8,6.7-1c0.2,0.1,0.4,0.1,0.6,0.1\n\t\tc2.5,0.4,2.6,0.5,2.4,2.6C44.9,38.2,44,39.1,42,39C40.8,38.9,39.6,38.7,38.4,38.5z\"/>\n\t<path class=\"st0\" d=\"M46.2,27.2c0,2.3-0.9,3.2-2.5,3.1c-2.2-0.2-4.4-0.2-6.5-0.5c-0.7-0.1-1.7-0.5-2-1.1c-0.8-1.6-0.5-2.3,1.3-2.5\n\t\tc3-0.3,6-0.2,9-0.1C45.9,26.1,46.2,27.1,46.2,27.2z\"/>\n\t<path class=\"st0\" d=\"M21.2,9.6c1.5-1.3,3.2-1.7,5.1-1C26,10.2,23.1,10.7,21.2,9.6z\"/>\n</g>\n</svg>",
    "palette": [
      "#9C332B"
    ]
  },
  {
    "id": "html5",
    "slug": "html5",
    "name": "HTML 5",
    "enName": "HTML 5",
    "svgFile": "html5.svg",
    "category": "dev",
    "categoryName": "编程语言与开发",
    "brandColor": "#E34F26",
    "description": "HTML 5（HTML 5）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "HTML 5",
      "HTML 5",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "编程语言与开发",
      "html5"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#E44D26;}\n\t.st1{fill:#FC5832;}\n\t.st2{fill:#EBEBEB;}\n\t.st3{fill:#FFFFFF;}\n</style>\n<g id=\"html5\">\n\t<path class=\"st0\" d=\"M17.5,86L10.3,5h79.4l-7.2,81L50,95L17.5,86z\"/>\n\t<path class=\"st1\" d=\"M50,88.1l26.3-7.3l6.2-69.2H50V88.1z\"/>\n\t<path class=\"st2\" d=\"M50,41.7H36.9l-0.9-10.2H50v-9.9H25.1l0.2,2.7l2.4,27.4H50V41.7z M50,67.5L50,67.5l-11.1-3l-0.7-7.9h-10\n\t\tl1.4,15.6L50,77.8l0,0V67.5z\"/>\n\t<path class=\"st3\" d=\"M50,41.7v9.9h12.2L61,64.5l-11.1,3v10.3l20.4-5.6l0.1-1.7l2.3-26.2l0.2-2.7h-2.7L50,41.7z M50,21.6v9.9h24\n\t\tl0.2-2.2l0.5-5l0.2-2.7L50,21.6z\"/>\n</g>\n</svg>",
    "palette": [
      "#E34F26",
      "#E44D26",
      "#FC5832",
      "#EBEBEB"
    ]
  },
  {
    "id": "iconfont",
    "slug": "iconfont",
    "name": "阿里巴巴矢量图标库",
    "enName": "Iconfont",
    "svgFile": "iconfont.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#00F9E5",
    "description": "阿里巴巴矢量图标库（Iconfont）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "阿里巴巴矢量图标库",
      "Iconfont",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "iconfont"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#00F9E5;}\n\t.st1{fill:#FFFFFF;}\n\t.st2{fill:#0C6066;}\n\t.st3{fill:#1E1E1E;}\n\t.st4{fill:url(#SVGID_1_);}\n\t.st5{fill:url(#SVGID_00000091013474512210227740000000683336018043730826_);}\n</style>\n<g id=\"iconfont\">\n\t<g>\n\t\t<path class=\"st0\" d=\"M87.1,54c0.6,0.8,0.9,1.8,0.8,2.8C87.1,76.9,70.5,93,50.1,93S13,76.9,12.2,56.7c-0.1-1,0.2-2,0.8-2.8L46.9,9\n\t\t\tc1.7-2.3,5.1-2.3,6.9,0C53.8,9,87.1,54,87.1,54z\"/>\n\t\t<path class=\"st1\" d=\"M37.9,68.9c-7.7,6.9-19.4,6.3-26.4-1.3c-6.9-7.7-6.3-19.4,1.3-26.4c7.7-6.9,19.4-6.3,26.4,1.3\n\t\t\tS45.6,61.9,37.9,68.9z\"/>\n\t\t<g>\n\t\t\t<path class=\"st2\" d=\"M25.4,75.4c-5.6,0-11.1-2.3-15.1-6.7c-7.5-8.4-6.9-21.3,1.4-28.8c4.1-3.7,9.3-5.6,14.7-5.3\n\t\t\t\tc5.4,0.3,10.5,2.6,14.2,6.7c7.5,8.4,6.9,21.3-1.4,28.8C35.2,73.7,30.3,75.4,25.4,75.4z M25.4,38.1c-4.2,0-8.2,1.5-11.4,4.4\n\t\t\t\tc-6.9,6.3-7.5,17-1.2,23.9c3,3.4,7.2,5.3,11.7,5.6s8.9-1.4,12.2-4.4c6.9-6.3,7.5-17,1.2-23.9c-3-3.4-7.2-5.3-11.7-5.6\n\t\t\t\tC26.2,38.1,25.4,38.1,25.4,38.1z\"/>\n\t\t</g>\n\t\t<path class=\"st3\" d=\"M18.7,47.6c-4.1,3.7-4.4,9.9-0.7,13.9c3.7,4.1,9.9,4.4,13.9,0.7c1.4-1.2,2.3-2.7,2.8-4.3L18.7,47.6z\"/>\n\t\t<g>\n\t\t\t<path class=\"st2\" d=\"M24.8,35.8L45.4,7.4C46.5,5.9,48.3,5,50.2,5c1.9,0,3.6,0.9,4.7,2.4l20.3,28.5l-4.1,0.3L52.3,9.5\n\t\t\t\tc-0.5-0.6-1.2-1-2-1c-0.8,0-1.5,0.4-2,1L28.5,36.6L24.8,35.8z M18.3,72.5c1.7,3.3,4.1,6.3,6.9,9c6.7,6.4,15.5,10,24.8,10\n\t\t\t\tS68,88,74.7,81.5c3-2.9,5.4-6.2,7.2-9.8l4.9-2.6c-2,5.6-5.3,10.7-9.7,14.9c-7.4,7.1-17,11-27.2,11C39.8,95,30,91.1,22.7,84.1\n\t\t\t\tc-4.3-4.1-7.5-9-9.6-14.5C13.2,69.6,18.3,72.5,18.3,72.5z\"/>\n\t\t</g>\n\t\t\n\t\t\t<linearGradient id=\"SVGID_1_\" gradientUnits=\"userSpaceOnUse\" x1=\"-247.6252\" y1=\"1432.0598\" x2=\"-246.8717\" y2=\"1432.0598\" gradientTransform=\"matrix(33.9116 33.9116 -33.9116 33.9116 56979.2812 -40130.1406)\">\n\t\t\t<stop  offset=\"0\" style=\"stop-color:#00F9E5\"/>\n\t\t\t<stop  offset=\"0.568\" style=\"stop-color:#299DF4\"/>\n\t\t\t<stop  offset=\"1\" style=\"stop-color:#4A54FF\"/>\n\t\t</linearGradient>\n\t\t<path class=\"st4\" d=\"M42.5,62.5c2.9-6.8,1.7-15-3.8-20.6c-6.9-7-18.3-7.4-25.7-0.9c-0.5,0.5-1.1,1-1.6,1.6\n\t\t\tc-0.2,0.2-0.1,0.4,0.1,0.5L42,62.7C42.2,62.8,42.5,62.7,42.5,62.5z\"/>\n\t\t<g>\n\t\t\t<path class=\"st2\" d=\"M42.5,62.5l1.6,0.7c1.1-2.6,1.7-5.4,1.7-8.2c0-5.2-2-10.4-5.9-14.4c-4-4-9.3-6-14.5-6\n\t\t\t\tc-4.8,0-9.7,1.7-13.6,5.1c-0.6,0.5-1.2,1.1-1.7,1.7c-0.4,0.5-0.5,0.9-0.5,1.4c0,0.7,0.3,1.4,1,1.7L41,64.1\n\t\t\t\tc0.4,0.2,0.8,0.3,1.1,0.3s0.8-0.1,1.1-0.3c0.3-0.2,0.6-0.5,0.8-0.9L42.5,62.5L41,61.9l1.3,0.6l-0.8-1.2c-0.2,0.2-0.5,0.4-0.5,0.6\n\t\t\t\tl1.3,0.6l-0.8-1.2l0.8,1.2V61c-0.3,0-0.5,0.1-0.8,0.2l0.8,1.2V61v1.4l0.8-1.2c-0.2-0.2-0.5-0.2-0.8-0.2v1.4l0.8-1.2L12.5,41.6\n\t\t\t\tl-0.8,1.2h1.4c0-0.5-0.2-0.9-0.7-1.2l-0.8,1.2h1.4h-1.4l1.1,1c0.2-0.3,0.4-0.6,0.4-1h-1.4l1.1,1c0.5-0.5,0.9-1,1.4-1.4\n\t\t\t\tc3.2-2.8,7.2-4.2,11.2-4.2c4.4,0,8.8,1.7,12.1,5c3.3,3.3,4.9,7.6,4.9,11.9c0,2.3-0.5,4.7-1.4,6.8L42.5,62.5L42.5,62.5z\"/>\n\t\t</g>\n\t\t<path class=\"st1\" d=\"M62.1,68.9c7.7,6.9,19.4,6.3,26.4-1.3c6.9-7.7,6.3-19.4-1.3-26.4c-7.7-6.9-19.4-6.3-26.4,1.3\n\t\t\tS54.4,61.9,62.1,68.9z\"/>\n\t\t<g>\n\t\t\t<path class=\"st2\" d=\"M60.8,70.1c-8.4-7.5-9-20.5-1.4-28.8c3.7-4.1,8.7-6.4,14.2-6.7c5.4-0.3,10.7,1.6,14.7,5.3\n\t\t\t\tc8.4,7.5,9,20.5,1.4,28.8c-4,4.4-9.6,6.7-15.1,6.7C69.7,75.4,64.8,73.7,60.8,70.1z M73.7,38.1c-4.5,0.2-8.7,2.2-11.7,5.6\n\t\t\t\tc-6.3,6.9-5.7,17.7,1.2,23.9c3.4,3,7.7,4.6,12.2,4.4s8.7-2.2,11.7-5.6c6.3-6.9,5.7-17.7-1.2-23.9c-3.2-2.9-7.2-4.4-11.4-4.4\n\t\t\t\tC74.6,38.1,73.7,38.1,73.7,38.1z\"/>\n\t\t</g>\n\t\t<path class=\"st3\" d=\"M81.3,47.5c4.1,3.7,4.4,9.9,0.7,13.9c-3.7,4.1-9.9,4.4-13.9,0.7c-1.4-1.2-2.3-2.7-2.8-4.3\n\t\t\tC65.3,57.8,81.3,47.5,81.3,47.5z\"/>\n\t\t\n\t\t\t<linearGradient id=\"SVGID_00000140014693355448825290000003691846375539075480_\" gradientUnits=\"userSpaceOnUse\" x1=\"-312.6441\" y1=\"1497.0791\" x2=\"-311.891\" y2=\"1497.0791\" gradientTransform=\"matrix(-33.9116 33.9116 33.9116 33.9116 -61289.0938 -40130.207)\">\n\t\t\t<stop  offset=\"0\" style=\"stop-color:#00F9E5\"/>\n\t\t\t<stop  offset=\"0.568\" style=\"stop-color:#299DF4\"/>\n\t\t\t<stop  offset=\"1\" style=\"stop-color:#4A54FF\"/>\n\t\t</linearGradient>\n\t\t<path style=\"fill:url(#SVGID_00000140014693355448825290000003691846375539075480_);\" d=\"M57.5,62.5c-2.9-6.8-1.7-15,3.8-20.6\n\t\t\tc6.9-7,18.3-7.4,25.7-0.9c0.5,0.5,1.1,1,1.6,1.6c0.2,0.2,0.1,0.4-0.1,0.5L58,62.6C57.8,62.8,57.5,62.7,57.5,62.5z\"/>\n\t\t<g>\n\t\t\t<path class=\"st2\" d=\"M57.5,62.5l1.6-0.7c-1-2.2-1.4-4.4-1.4-6.8c0-4.3,1.6-8.6,4.9-11.9c3.2-3.3,7.7-5,12.1-5c4,0,8,1.4,11.2,4.2\n\t\t\t\tc0.5,0.5,1,0.9,1.4,1.4l1.1-1h-1.4c0,0.3,0.2,0.7,0.4,1l1.1-1h-1.4h1.4l-0.8-1.2c-0.4,0.3-0.7,0.8-0.7,1.2h1.4l-0.8-1.2L57,61.2\n\t\t\t\tl0.8,1.2V61c-0.2,0-0.5,0.1-0.8,0.2l0.8,1.2V61v1.4l0.8-1.2C58.3,61,58.1,61,57.8,61v1.4l0.8-1.2l-0.8,1.2l1.3-0.6\n\t\t\t\tc-0.2-0.3-0.3-0.5-0.5-0.6l-0.8,1.2l1.3-0.6L57.5,62.5l-1.6,0.7c0.2,0.4,0.5,0.8,0.8,0.9c0.3,0.2,0.8,0.3,1.1,0.3\n\t\t\t\ts0.8-0.1,1.1-0.3l30.5-19.7c0.6-0.4,0.9-1.1,0.9-1.7c0-0.5-0.2-1-0.5-1.4c-0.5-0.6-1.1-1.1-1.7-1.7c-3.8-3.4-8.7-5.1-13.6-5.1\n\t\t\t\tc-5.3,0-10.6,2-14.5,6s-5.9,9.2-5.9,14.4c0,2.8,0.6,5.6,1.7,8.2C55.9,63.1,57.5,62.5,57.5,62.5z\"/>\n\t\t</g>\n\t</g>\n</g>\n</svg>",
    "palette": [
      "#00F9E5",
      "#299DF4",
      "#4A54FF",
      "#0C6066"
    ]
  },
  {
    "id": "java",
    "slug": "java",
    "name": "Java",
    "enName": "Java",
    "svgFile": "java.svg",
    "category": "dev",
    "categoryName": "编程语言与开发",
    "brandColor": "#007396",
    "description": "Java（Java）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Java",
      "Java",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "编程语言与开发",
      "java"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#5281A0;}\n\t.st1{fill:#E66E09;}\n</style>\n<g id=\"java\">\n\t<path class=\"st0\" d=\"M38.2,74.6c0,0-3.4,2,2.4,2.7c7.1,0.8,10.8,0.7,18.6-0.8c0,0,2.1,1.3,5,2.4C46.6,86.5,24.4,78.5,38.2,74.6\"/>\n\t<path class=\"st0\" d=\"M36,64.7c0,0-3.9,2.9,2,3.5c7.6,0.8,13.6,0.9,24-1.2c0,0,1.4,1.5,3.7,2.3C44.5,75.5,20.8,69.8,36,64.7\"/>\n\t<path class=\"st1\" d=\"M54.2,48c4.3,5-1.1,9.5-1.1,9.5s11-5.7,6-12.8c-4.7-6.6-8.4-9.9,11.3-21.3C70.3,23.4,39.5,31.1,54.2,48\"/>\n\t<path class=\"st0\" d=\"M77.5,81.9c0,0,2.5,2.1-2.8,3.7c-10.2,3.1-42.3,4-51.3,0.1c-3.2-1.4,2.8-3.3,4.7-3.7c2-0.4,3.1-0.3,3.1-0.3\n\t\tc-3.6-2.5-23.1,4.9-9.9,7.1C57.2,94.5,86.8,86.1,77.5,81.9\"/>\n\t<path class=\"st0\" d=\"M39.8,54.5c0,0-16.4,3.9-5.8,5.3c4.5,0.6,13.4,0.5,21.6-0.2c6.8-0.6,13.6-1.8,13.6-1.8s-2.4,1-4.1,2.2\n\t\tc-16.6,4.4-48.7,2.3-39.5-2.1C33.5,54.1,39.8,54.5,39.8,54.5\"/>\n\t<path class=\"st0\" d=\"M69.2,70.9c16.9-8.8,9.1-17.2,3.6-16.1c-1.3,0.3-1.9,0.5-1.9,0.5s0.5-0.8,1.4-1.1c10.8-3.8,19.1,11.2-3.5,17.1\n\t\tC68.8,71.4,69.1,71.1,69.2,70.9\"/>\n\t<path class=\"st1\" d=\"M59,5c0,0,9.4,9.4-8.9,23.7c-14.6,11.5-3.3,18.1,0,25.6c-8.5-7.7-14.8-14.5-10.6-20.8\n\t\tC45.7,24.3,62.8,19.9,59,5\"/>\n\t<path class=\"st0\" d=\"M41.5,94.7c16.2,1,41.1-0.6,41.7-8.2c0,0-1.1,2.9-13.4,5.2c-13.8,2.6-30.9,2.3-41,0.6\n\t\tC28.8,92.3,30.8,94,41.5,94.7\"/>\n</g>\n</svg>",
    "palette": [
      "#007396",
      "#5281A0",
      "#E66E09"
    ]
  },
  {
    "id": "jd",
    "slug": "jd",
    "name": "京东",
    "enName": "Jd",
    "svgFile": "jd.svg",
    "category": "platform",
    "categoryName": "主流互联网平台",
    "brandColor": "#E1251B",
    "description": "京东（Jd）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "京东",
      "Jd",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "主流互联网平台",
      "jd"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#F10215;}\n</style>\n<g id=\"jd\">\n\t<path class=\"st0\" d=\"M45.5,50.5V40.1H6.4v10.4v0H23v10c0,1.8-0.3,2.8-1,3.3c-0.6,0.6-1.6,0.9-2.9,0.9v3.1c3.4-0.1,5.8-0.8,7.4-2.2\n\t\tc1.6-1.4,2.3-3.4,2.3-6.2v-8.9L45.5,50.5L45.5,50.5z M39.9,47.3H12.1v-4h27.8V47.3z\"/>\n\t<polygon class=\"st0\" points=\"28.9,32.2 23,32.2 23,34.6 5,34.6 5,37.9 46.9,37.9 46.9,34.6 28.9,34.6 \t\"/>\n\t<path class=\"st0\" d=\"M5,67.7h3.3c7.1-6.2,9-15,9-15h-6.4C10.1,59,7.5,64.2,5,67.7z\"/>\n\t<path class=\"st0\" d=\"M34.6,52.7c0,0,1.9,8.8,9,15h3.3c-2.5-3.5-5.1-8.8-5.9-15H34.6z\"/>\n\t<path class=\"st0\" d=\"M53.1,67.7h3.3c7.1-6.2,9-15,9-15h-6.4C58.2,59,55.5,64.2,53.1,67.7z\"/>\n\t<path class=\"st0\" d=\"M82.7,52.7c0,0,1.9,8.8,9,15H95c-2.5-3.5-5.1-8.8-5.9-15H82.7z\"/>\n\t<path class=\"st0\" d=\"M67.8,34.6l1.1-2.5h-5.9l-1.2,2.5h-8.9v3.3h7.3l-5.9,12.7h17v10c0,1.9-0.3,2.8-1,3.3c-0.6,0.6-1.6,0.9-2.9,0.9\n\t\tv3.1c3.4-0.1,5.8-0.8,7.4-2.2c1.6-1.4,2.3-3.4,2.3-6.2v-8.9h16.2v-0.2v-3.1H77.4v-7h-5.8v7H62l4.3-9.4H95v-3.3H67.8z\"/>\n</g>\n</svg>",
    "palette": [
      "#E1251B",
      "#F10215"
    ]
  },
  {
    "id": "kafka",
    "slug": "kafka",
    "name": "Kafka",
    "enName": "Kafka",
    "svgFile": "kafka.svg",
    "category": "cloud",
    "categoryName": "云原生与基础设施",
    "brandColor": "#1A1919",
    "description": "Kafka（Kafka）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Kafka",
      "Kafka",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "云原生与基础设施",
      "kafka"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #1a1919;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-1\" d=\"M43.26,13.01c-1-1-2.38-1.61-3.92-1.61s-2.91.62-3.89,1.61h-.03c-.99.99-1.61,2.38-1.61,3.91s.62,2.91,1.61,3.9l.03.03c.98.99,2.35,1.6,3.89,1.6s2.92-.61,3.92-1.6v-.03c1.01-.98,1.62-2.36,1.62-3.9s-.61-2.91-1.6-3.91h-.01ZM39.35,88.61c1.54,0,2.92-.63,3.92-1.61v-.03c1.01-.98,1.62-2.36,1.62-3.89s-.61-2.92-1.6-3.91h-.01c-1-1.01-2.38-1.62-3.92-1.62s-2.91.61-3.89,1.62h-.03c-.99,1-1.61,2.38-1.61,3.91s.62,2.91,1.61,3.89l.03.03c.98.98,2.35,1.61,3.89,1.61ZM69.44,71.87c1.37-.36,2.61-1.24,3.36-2.57l.1-.19c.67-1.26.8-2.71.44-4-.36-1.38-1.25-2.6-2.57-3.36l-.08-.05c-1.29-.71-2.76-.86-4.11-.5-1.37.34-2.61,1.26-3.36,2.57-.76,1.31-.92,2.81-.56,4.2.38,1.36,1.26,2.59,2.57,3.36h0c1.32.76,2.81.89,4.2.54ZM45.01,44.34c-1.45-1.45-3.45-2.35-5.66-2.35s-4.21.91-5.65,2.35c-1.44,1.44-2.33,3.44-2.33,5.65s.89,4.21,2.33,5.68c1.45,1.44,3.44,2.34,5.65,2.34s4.21-.9,5.66-2.34c1.45-1.46,2.34-3.46,2.34-5.68s-.89-4.21-2.34-5.65ZM41.83,34.93c3.21.53,6.1,2.07,8.31,4.29h.02c.35.35.69.74,1.01,1.12l5.51-3.19c-.74-2.24-.78-4.58-.18-6.78.79-2.94,2.69-5.57,5.55-7.22l.09-.06c2.83-1.6,6.04-1.93,8.94-1.15,2.94.79,5.59,2.7,7.24,5.56h0c1.64,2.85,1.97,6.1,1.19,9.04-.78,2.94-2.7,5.59-5.55,7.23l-.75.44h-.08c-2.64,1.26-5.55,1.45-8.21.75-2.19-.58-4.2-1.8-5.77-3.54l-5.51,3.18c.63,1.67.98,3.48.98,5.39s-.35,3.73-.98,5.41l5.51,3.17c1.57-1.76,3.58-2.96,5.77-3.54,2.94-.8,6.2-.46,9.04,1.2l.18.09h0c2.75,1.68,4.6,4.25,5.37,7.15.78,2.91.45,6.17-1.19,9.02l-.1.2v-.02c-1.66,2.74-4.26,4.6-7.13,5.39-2.94.78-6.2.44-9.04-1.19v-.02c-2.86-1.65-4.77-4.29-5.55-7.23-.6-2.19-.56-4.53.18-6.77l-5.51-3.18c-.32.38-.66.75-1.01,1.1l-.02.02c-2.21,2.21-5.09,3.75-8.31,4.27v6.37c2.29.48,4.34,1.62,5.95,3.23v.02c2.16,2.14,3.5,5.13,3.5,8.41s-1.33,6.24-3.49,8.4v.03c-2.18,2.15-5.15,3.49-8.44,3.49s-6.25-1.33-8.41-3.49h0v-.03c-2.16-2.15-3.49-5.12-3.49-8.4s1.34-6.27,3.49-8.41v-.02h0c1.61-1.61,3.66-2.75,5.94-3.23v-6.37c-3.21-.51-6.09-2.05-8.3-4.27l-.02-.02c-2.75-2.76-4.47-6.56-4.47-10.78s1.72-8.01,4.47-10.77h.02c2.2-2.22,5.08-3.76,8.3-4.29v-6.34c-2.28-.49-4.34-1.64-5.94-3.24h0v-.02c-2.16-2.16-3.49-5.13-3.49-8.41s1.34-6.26,3.49-8.41h0c2.16-2.17,5.15-3.5,8.41-3.5s6.26,1.33,8.43,3.49h0s0,0,0,0c2.15,2.15,3.49,5.15,3.49,8.41s-1.33,6.25-3.49,8.41v.02c-1.61,1.6-3.67,2.74-5.96,3.24v6.34ZM72.8,30.7l-.05-.07c-.76-1.28-1.97-2.14-3.32-2.5-1.39-.37-2.88-.21-4.21.55h0c-1.33.75-2.21,1.98-2.58,3.36-.36,1.37-.21,2.88.56,4.2l.03.03c.76,1.3,1.98,2.17,3.33,2.52,1.36.39,2.88.22,4.19-.54l.07-.03c1.29-.77,2.15-1.98,2.5-3.32.37-1.38.22-2.88-.54-4.2Z\"/>\n</svg>",
    "palette": [
      "#1A1919"
    ],
    "darkSvgFile": "kafka_on_dark.svg",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #ccc;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-1\" d=\"M43.26,13.01c-1-1-2.38-1.61-3.92-1.61s-2.91.62-3.89,1.61h-.03c-.99.99-1.61,2.38-1.61,3.91s.62,2.91,1.61,3.9l.03.03c.98.99,2.35,1.6,3.89,1.6s2.92-.61,3.92-1.6v-.03c1.01-.98,1.62-2.36,1.62-3.9s-.61-2.91-1.6-3.91h-.01ZM39.35,88.61c1.54,0,2.92-.63,3.92-1.61v-.03c1.01-.98,1.62-2.36,1.62-3.89s-.61-2.92-1.6-3.91h-.01c-1-1.01-2.38-1.62-3.92-1.62s-2.91.61-3.89,1.62h-.03c-.99,1-1.61,2.38-1.61,3.91s.62,2.91,1.61,3.89l.03.03c.98.98,2.35,1.61,3.89,1.61ZM69.44,71.87c1.37-.36,2.61-1.24,3.36-2.57l.1-.19c.67-1.26.8-2.71.44-4-.36-1.38-1.25-2.6-2.57-3.36l-.08-.05c-1.29-.71-2.76-.86-4.11-.5-1.37.34-2.61,1.26-3.36,2.57-.76,1.31-.92,2.81-.56,4.2.38,1.36,1.26,2.59,2.57,3.36h0c1.32.76,2.81.89,4.2.54ZM45.01,44.34c-1.45-1.45-3.45-2.35-5.66-2.35s-4.21.91-5.65,2.35c-1.44,1.44-2.33,3.44-2.33,5.65s.89,4.21,2.33,5.68c1.45,1.44,3.44,2.34,5.65,2.34s4.21-.9,5.66-2.34c1.45-1.46,2.34-3.46,2.34-5.68s-.89-4.21-2.34-5.65ZM41.83,34.93c3.21.53,6.1,2.07,8.31,4.29h.02c.35.35.69.74,1.01,1.12l5.51-3.19c-.74-2.24-.78-4.58-.18-6.78.79-2.94,2.69-5.57,5.55-7.22l.09-.06c2.83-1.6,6.04-1.93,8.94-1.15,2.94.79,5.59,2.7,7.24,5.56h0c1.64,2.85,1.97,6.1,1.19,9.04-.78,2.94-2.7,5.59-5.55,7.23l-.75.44h-.08c-2.64,1.26-5.55,1.45-8.21.75-2.19-.58-4.2-1.8-5.77-3.54l-5.51,3.18c.63,1.67.98,3.48.98,5.39s-.35,3.73-.98,5.41l5.51,3.17c1.57-1.76,3.58-2.96,5.77-3.54,2.94-.8,6.2-.46,9.04,1.2l.18.09h0c2.75,1.68,4.6,4.25,5.37,7.15.78,2.91.45,6.17-1.19,9.02l-.1.2v-.02c-1.66,2.74-4.26,4.6-7.13,5.39-2.94.78-6.2.44-9.04-1.19v-.02c-2.86-1.65-4.77-4.29-5.55-7.23-.6-2.19-.56-4.53.18-6.77l-5.51-3.18c-.32.38-.66.75-1.01,1.1l-.02.02c-2.21,2.21-5.09,3.75-8.31,4.27v6.37c2.29.48,4.34,1.62,5.95,3.23v.02c2.16,2.14,3.5,5.13,3.5,8.41s-1.33,6.24-3.49,8.4v.03c-2.18,2.15-5.15,3.49-8.44,3.49s-6.25-1.33-8.41-3.49h0v-.03c-2.16-2.15-3.49-5.12-3.49-8.4s1.34-6.27,3.49-8.41v-.02h0c1.61-1.61,3.66-2.75,5.94-3.23v-6.37c-3.21-.51-6.09-2.05-8.3-4.27l-.02-.02c-2.75-2.76-4.47-6.56-4.47-10.78s1.72-8.01,4.47-10.77h.02c2.2-2.22,5.08-3.76,8.3-4.29v-6.34c-2.28-.49-4.34-1.64-5.94-3.24h0v-.02c-2.16-2.16-3.49-5.13-3.49-8.41s1.34-6.26,3.49-8.41h0c2.16-2.17,5.15-3.5,8.41-3.5s6.26,1.33,8.43,3.49h0s0,0,0,0c2.15,2.15,3.49,5.15,3.49,8.41s-1.33,6.25-3.49,8.41v.02c-1.61,1.6-3.67,2.74-5.96,3.24v6.34ZM72.8,30.7l-.05-.07c-.76-1.28-1.97-2.14-3.32-2.5-1.39-.37-2.88-.21-4.21.55h0c-1.33.75-2.21,1.98-2.58,3.36-.36,1.37-.21,2.88.56,4.2l.03.03c.76,1.3,1.98,2.17,3.33,2.52,1.36.39,2.88.22,4.19-.54l.07-.03c1.29-.77,2.15-1.98,2.5-3.32.37-1.38.22-2.88-.54-4.2Z\"/>\n</svg>"
  },
  {
    "id": "kafka_on_dark",
    "slug": "kafka_on_dark",
    "name": "Kafka（暗色模式）",
    "enName": "Kafka_on_dark",
    "svgFile": "kafka_on_dark.svg",
    "darkSvgFile": "kafka_on_dark.svg",
    "category": "cloud",
    "categoryName": "云原生与基础设施",
    "brandColor": "#CCCCCC",
    "description": "Kafka（暗色模式）（Kafka_on_dark）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Kafka（暗色模式）",
      "Kafka_on_dark",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "云原生与基础设施",
      "kafka_on_dark"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #ccc;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-1\" d=\"M43.26,13.01c-1-1-2.38-1.61-3.92-1.61s-2.91.62-3.89,1.61h-.03c-.99.99-1.61,2.38-1.61,3.91s.62,2.91,1.61,3.9l.03.03c.98.99,2.35,1.6,3.89,1.6s2.92-.61,3.92-1.6v-.03c1.01-.98,1.62-2.36,1.62-3.9s-.61-2.91-1.6-3.91h-.01ZM39.35,88.61c1.54,0,2.92-.63,3.92-1.61v-.03c1.01-.98,1.62-2.36,1.62-3.89s-.61-2.92-1.6-3.91h-.01c-1-1.01-2.38-1.62-3.92-1.62s-2.91.61-3.89,1.62h-.03c-.99,1-1.61,2.38-1.61,3.91s.62,2.91,1.61,3.89l.03.03c.98.98,2.35,1.61,3.89,1.61ZM69.44,71.87c1.37-.36,2.61-1.24,3.36-2.57l.1-.19c.67-1.26.8-2.71.44-4-.36-1.38-1.25-2.6-2.57-3.36l-.08-.05c-1.29-.71-2.76-.86-4.11-.5-1.37.34-2.61,1.26-3.36,2.57-.76,1.31-.92,2.81-.56,4.2.38,1.36,1.26,2.59,2.57,3.36h0c1.32.76,2.81.89,4.2.54ZM45.01,44.34c-1.45-1.45-3.45-2.35-5.66-2.35s-4.21.91-5.65,2.35c-1.44,1.44-2.33,3.44-2.33,5.65s.89,4.21,2.33,5.68c1.45,1.44,3.44,2.34,5.65,2.34s4.21-.9,5.66-2.34c1.45-1.46,2.34-3.46,2.34-5.68s-.89-4.21-2.34-5.65ZM41.83,34.93c3.21.53,6.1,2.07,8.31,4.29h.02c.35.35.69.74,1.01,1.12l5.51-3.19c-.74-2.24-.78-4.58-.18-6.78.79-2.94,2.69-5.57,5.55-7.22l.09-.06c2.83-1.6,6.04-1.93,8.94-1.15,2.94.79,5.59,2.7,7.24,5.56h0c1.64,2.85,1.97,6.1,1.19,9.04-.78,2.94-2.7,5.59-5.55,7.23l-.75.44h-.08c-2.64,1.26-5.55,1.45-8.21.75-2.19-.58-4.2-1.8-5.77-3.54l-5.51,3.18c.63,1.67.98,3.48.98,5.39s-.35,3.73-.98,5.41l5.51,3.17c1.57-1.76,3.58-2.96,5.77-3.54,2.94-.8,6.2-.46,9.04,1.2l.18.09h0c2.75,1.68,4.6,4.25,5.37,7.15.78,2.91.45,6.17-1.19,9.02l-.1.2v-.02c-1.66,2.74-4.26,4.6-7.13,5.39-2.94.78-6.2.44-9.04-1.19v-.02c-2.86-1.65-4.77-4.29-5.55-7.23-.6-2.19-.56-4.53.18-6.77l-5.51-3.18c-.32.38-.66.75-1.01,1.1l-.02.02c-2.21,2.21-5.09,3.75-8.31,4.27v6.37c2.29.48,4.34,1.62,5.95,3.23v.02c2.16,2.14,3.5,5.13,3.5,8.41s-1.33,6.24-3.49,8.4v.03c-2.18,2.15-5.15,3.49-8.44,3.49s-6.25-1.33-8.41-3.49h0v-.03c-2.16-2.15-3.49-5.12-3.49-8.4s1.34-6.27,3.49-8.41v-.02h0c1.61-1.61,3.66-2.75,5.94-3.23v-6.37c-3.21-.51-6.09-2.05-8.3-4.27l-.02-.02c-2.75-2.76-4.47-6.56-4.47-10.78s1.72-8.01,4.47-10.77h.02c2.2-2.22,5.08-3.76,8.3-4.29v-6.34c-2.28-.49-4.34-1.64-5.94-3.24h0v-.02c-2.16-2.16-3.49-5.13-3.49-8.41s1.34-6.26,3.49-8.41h0c2.16-2.17,5.15-3.5,8.41-3.5s6.26,1.33,8.43,3.49h0s0,0,0,0c2.15,2.15,3.49,5.15,3.49,8.41s-1.33,6.25-3.49,8.41v.02c-1.61,1.6-3.67,2.74-5.96,3.24v6.34ZM72.8,30.7l-.05-.07c-.76-1.28-1.97-2.14-3.32-2.5-1.39-.37-2.88-.21-4.21.55h0c-1.33.75-2.21,1.98-2.58,3.36-.36,1.37-.21,2.88.56,4.2l.03.03c.76,1.3,1.98,2.17,3.33,2.52,1.36.39,2.88.22,4.19-.54l.07-.03c1.29-.77,2.15-1.98,2.5-3.32.37-1.38.22-2.88-.54-4.2Z\"/>\n</svg>",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #ccc;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-1\" d=\"M43.26,13.01c-1-1-2.38-1.61-3.92-1.61s-2.91.62-3.89,1.61h-.03c-.99.99-1.61,2.38-1.61,3.91s.62,2.91,1.61,3.9l.03.03c.98.99,2.35,1.6,3.89,1.6s2.92-.61,3.92-1.6v-.03c1.01-.98,1.62-2.36,1.62-3.9s-.61-2.91-1.6-3.91h-.01ZM39.35,88.61c1.54,0,2.92-.63,3.92-1.61v-.03c1.01-.98,1.62-2.36,1.62-3.89s-.61-2.92-1.6-3.91h-.01c-1-1.01-2.38-1.62-3.92-1.62s-2.91.61-3.89,1.62h-.03c-.99,1-1.61,2.38-1.61,3.91s.62,2.91,1.61,3.89l.03.03c.98.98,2.35,1.61,3.89,1.61ZM69.44,71.87c1.37-.36,2.61-1.24,3.36-2.57l.1-.19c.67-1.26.8-2.71.44-4-.36-1.38-1.25-2.6-2.57-3.36l-.08-.05c-1.29-.71-2.76-.86-4.11-.5-1.37.34-2.61,1.26-3.36,2.57-.76,1.31-.92,2.81-.56,4.2.38,1.36,1.26,2.59,2.57,3.36h0c1.32.76,2.81.89,4.2.54ZM45.01,44.34c-1.45-1.45-3.45-2.35-5.66-2.35s-4.21.91-5.65,2.35c-1.44,1.44-2.33,3.44-2.33,5.65s.89,4.21,2.33,5.68c1.45,1.44,3.44,2.34,5.65,2.34s4.21-.9,5.66-2.34c1.45-1.46,2.34-3.46,2.34-5.68s-.89-4.21-2.34-5.65ZM41.83,34.93c3.21.53,6.1,2.07,8.31,4.29h.02c.35.35.69.74,1.01,1.12l5.51-3.19c-.74-2.24-.78-4.58-.18-6.78.79-2.94,2.69-5.57,5.55-7.22l.09-.06c2.83-1.6,6.04-1.93,8.94-1.15,2.94.79,5.59,2.7,7.24,5.56h0c1.64,2.85,1.97,6.1,1.19,9.04-.78,2.94-2.7,5.59-5.55,7.23l-.75.44h-.08c-2.64,1.26-5.55,1.45-8.21.75-2.19-.58-4.2-1.8-5.77-3.54l-5.51,3.18c.63,1.67.98,3.48.98,5.39s-.35,3.73-.98,5.41l5.51,3.17c1.57-1.76,3.58-2.96,5.77-3.54,2.94-.8,6.2-.46,9.04,1.2l.18.09h0c2.75,1.68,4.6,4.25,5.37,7.15.78,2.91.45,6.17-1.19,9.02l-.1.2v-.02c-1.66,2.74-4.26,4.6-7.13,5.39-2.94.78-6.2.44-9.04-1.19v-.02c-2.86-1.65-4.77-4.29-5.55-7.23-.6-2.19-.56-4.53.18-6.77l-5.51-3.18c-.32.38-.66.75-1.01,1.1l-.02.02c-2.21,2.21-5.09,3.75-8.31,4.27v6.37c2.29.48,4.34,1.62,5.95,3.23v.02c2.16,2.14,3.5,5.13,3.5,8.41s-1.33,6.24-3.49,8.4v.03c-2.18,2.15-5.15,3.49-8.44,3.49s-6.25-1.33-8.41-3.49h0v-.03c-2.16-2.15-3.49-5.12-3.49-8.4s1.34-6.27,3.49-8.41v-.02h0c1.61-1.61,3.66-2.75,5.94-3.23v-6.37c-3.21-.51-6.09-2.05-8.3-4.27l-.02-.02c-2.75-2.76-4.47-6.56-4.47-10.78s1.72-8.01,4.47-10.77h.02c2.2-2.22,5.08-3.76,8.3-4.29v-6.34c-2.28-.49-4.34-1.64-5.94-3.24h0v-.02c-2.16-2.16-3.49-5.13-3.49-8.41s1.34-6.26,3.49-8.41h0c2.16-2.17,5.15-3.5,8.41-3.5s6.26,1.33,8.43,3.49h0s0,0,0,0c2.15,2.15,3.49,5.15,3.49,8.41s-1.33,6.25-3.49,8.41v.02c-1.61,1.6-3.67,2.74-5.96,3.24v6.34ZM72.8,30.7l-.05-.07c-.76-1.28-1.97-2.14-3.32-2.5-1.39-.37-2.88-.21-4.21.55h0c-1.33.75-2.21,1.98-2.58,3.36-.36,1.37-.21,2.88.56,4.2l.03.03c.76,1.3,1.98,2.17,3.33,2.52,1.36.39,2.88.22,4.19-.54l.07-.03c1.29-.77,2.15-1.98,2.5-3.32.37-1.38.22-2.88-.54-4.2Z\"/>\n</svg>",
    "palette": [
      "#CCCCCC"
    ]
  },
  {
    "id": "kibana",
    "slug": "kibana",
    "name": "Kibana",
    "enName": "Kibana",
    "svgFile": "kibana.svg",
    "category": "cloud",
    "categoryName": "云原生与基础设施",
    "brandColor": "#F04E98",
    "description": "Kibana（Kibana）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Kibana",
      "Kibana",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "云原生与基础设施",
      "kibana"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .i {\n        fill: #fff;\n      }\n\n      .i, .j, .k, .l {\n        fill-rule: evenodd;\n        stroke-width: 0px;\n      }\n\n      .j {\n        fill: #f04e98;\n      }\n\n      .k {\n        fill: #00bfb3;\n      }\n\n      .m {\n        mask: url(#d);\n      }\n\n      .l {\n        fill: #343741;\n      }\n    </style>\n    <mask id=\"d\" data-name=\"mask\" x=\"18.18\" y=\"51.84\" width=\"65.57\" height=\"43.16\" maskUnits=\"userSpaceOnUse\">\n      <g id=\"e\" data-name=\"mask-2\">\n        <polygon id=\"f\" data-name=\"path-1\" class=\"i\" points=\"18.18 51.84 83.75 51.84 83.75 95 18.18 95 18.18 51.84\"/>\n      </g>\n    </mask>\n  </defs>\n  <path id=\"b\" data-name=\"Fill-1\" class=\"j\" d=\"M85.16,5H14.84v33.75c12.16,0,23.58,3.13,33.56,8.57L85.16,5Z\"/>\n  <path id=\"c\" data-name=\"Fill-3\" class=\"l\" d=\"M14.84,38.75v47.22l33.56-38.65c-9.98-5.44-21.4-8.57-33.56-8.57\"/>\n  <g class=\"m\">\n    <path id=\"g\" data-name=\"Fill-5\" class=\"k\" d=\"M55.66,51.84l-34.44,39.66-3.04,3.5h65.57c-3.6-17.73-13.89-33.01-28.09-43.16\"/>\n  </g>\n</svg>",
    "palette": [
      "#F04E98",
      "#00BFB3",
      "#343741"
    ]
  },
  {
    "id": "kimiai",
    "slug": "kimiai",
    "name": "Kimi AI",
    "enName": "Kimi AI",
    "svgFile": "kimiai.svg",
    "category": "ai",
    "categoryName": "人工智能与大模型",
    "brandColor": "#0179FB",
    "description": "Kimi AI（Kimi AI）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Kimi AI",
      "Kimi AI",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "人工智能与大模型",
      "kimiai"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .c {\n        fill: #000;\n      }\n\n      .c, .d {\n        stroke-width: 0px;\n      }\n\n      .d {\n        fill: #0179fb;\n      }\n    </style>\n  </defs>\n  <path class=\"c\" d=\"M63.05,43.59h-6.01c-.17,0-.22-.23-.08-.3.5-.26,1.31-.74,2.56-1.62,2.51-1.75,4.26-5.09,5.7-8.07,2.48-5.13,7.38-15.76,8.16-17.44.05-.11-.03-.23-.15-.23h-14.82c-.06,0-.12.04-.15.1l-12.27,27.47c-.03.06-.08.1-.15.1h-17.04c-.09,0-.16-.07-.16-.16v-27.34c0-.09-.07-.16-.16-.16h-13.33c-.09,0-.16.07-.16.16v71.1c0,.09.07.16.16.16h13.33c.09,0,.16-.07.16-.16v-29.79c0-.09.07-.16.16-.16h22.03c1.49-.01,3-.14,4.45-.44,3.18-.65,6.14-2.33,7.57-6.33.07-.19.35-.14.35.06v36.65c0,.09.07.16.16.16h13.33c.09,0,.16-.07.16-.16v-29.79c0-7.63-6.18-13.81-13.81-13.81Z\"/>\n  <path class=\"d\" d=\"M79.75,29.78c.47-.6,1.6-1.56,1.64-2.36.05-.87-.97-1.86-1.3-2.67-.86-2.12-.96-4.67-.32-6.86,1.43-4.89,7.07-6.45,11.38-4.29,3.82,1.91,4.5,6.92,3.3,10.67-.74,2.3-2.43,3.72-4.43,4.54-1.08.44-10.03.99-10.28.97Z\"/>\n</svg>",
    "palette": [
      "#0179FB"
    ],
    "darkSvgFile": "kimiai_on_dark.svg",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .c {\n        fill: #ccc;\n      }\n\n      .c, .d {\n        stroke-width: 0px;\n      }\n\n      .d {\n        fill: #0179fb;\n      }\n    </style>\n  </defs>\n  <path class=\"c\" d=\"M63.05,43.59h-6.01c-.17,0-.22-.23-.08-.3.5-.26,1.31-.74,2.56-1.62,2.51-1.75,4.26-5.09,5.7-8.07,2.48-5.13,7.38-15.76,8.16-17.44.05-.11-.03-.23-.15-.23h-14.82c-.06,0-.12.04-.15.1l-12.27,27.47c-.03.06-.08.1-.15.1h-17.04c-.09,0-.16-.07-.16-.16v-27.34c0-.09-.07-.16-.16-.16h-13.33c-.09,0-.16.07-.16.16v71.1c0,.09.07.16.16.16h13.33c.09,0,.16-.07.16-.16v-29.79c0-.09.07-.16.16-.16h22.03c1.49-.01,3-.14,4.45-.44,3.18-.65,6.14-2.33,7.57-6.33.07-.19.35-.14.35.06v36.65c0,.09.07.16.16.16h13.33c.09,0,.16-.07.16-.16v-29.79c0-7.63-6.18-13.81-13.81-13.81Z\"/>\n  <path class=\"d\" d=\"M79.75,29.78c.47-.6,1.6-1.56,1.64-2.36.05-.87-.97-1.86-1.3-2.67-.86-2.12-.96-4.67-.32-6.86,1.43-4.89,7.07-6.45,11.38-4.29,3.82,1.91,4.5,6.92,3.3,10.67-.74,2.3-2.43,3.72-4.43,4.54-1.08.44-10.03.99-10.28.97Z\"/>\n</svg>"
  },
  {
    "id": "kimiai_on_dark",
    "slug": "kimiai_on_dark",
    "name": "Kimi AI（暗色模式）",
    "enName": "Kimiai_on_dark",
    "svgFile": "kimiai_on_dark.svg",
    "darkSvgFile": "kimiai_on_dark.svg",
    "category": "ai",
    "categoryName": "人工智能与大模型",
    "brandColor": "#CCCCCC",
    "description": "Kimi AI（暗色模式）（Kimiai_on_dark）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Kimi AI（暗色模式）",
      "Kimiai_on_dark",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "人工智能与大模型",
      "kimiai_on_dark"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .c {\n        fill: #ccc;\n      }\n\n      .c, .d {\n        stroke-width: 0px;\n      }\n\n      .d {\n        fill: #0179fb;\n      }\n    </style>\n  </defs>\n  <path class=\"c\" d=\"M63.05,43.59h-6.01c-.17,0-.22-.23-.08-.3.5-.26,1.31-.74,2.56-1.62,2.51-1.75,4.26-5.09,5.7-8.07,2.48-5.13,7.38-15.76,8.16-17.44.05-.11-.03-.23-.15-.23h-14.82c-.06,0-.12.04-.15.1l-12.27,27.47c-.03.06-.08.1-.15.1h-17.04c-.09,0-.16-.07-.16-.16v-27.34c0-.09-.07-.16-.16-.16h-13.33c-.09,0-.16.07-.16.16v71.1c0,.09.07.16.16.16h13.33c.09,0,.16-.07.16-.16v-29.79c0-.09.07-.16.16-.16h22.03c1.49-.01,3-.14,4.45-.44,3.18-.65,6.14-2.33,7.57-6.33.07-.19.35-.14.35.06v36.65c0,.09.07.16.16.16h13.33c.09,0,.16-.07.16-.16v-29.79c0-7.63-6.18-13.81-13.81-13.81Z\"/>\n  <path class=\"d\" d=\"M79.75,29.78c.47-.6,1.6-1.56,1.64-2.36.05-.87-.97-1.86-1.3-2.67-.86-2.12-.96-4.67-.32-6.86,1.43-4.89,7.07-6.45,11.38-4.29,3.82,1.91,4.5,6.92,3.3,10.67-.74,2.3-2.43,3.72-4.43,4.54-1.08.44-10.03.99-10.28.97Z\"/>\n</svg>",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .c {\n        fill: #ccc;\n      }\n\n      .c, .d {\n        stroke-width: 0px;\n      }\n\n      .d {\n        fill: #0179fb;\n      }\n    </style>\n  </defs>\n  <path class=\"c\" d=\"M63.05,43.59h-6.01c-.17,0-.22-.23-.08-.3.5-.26,1.31-.74,2.56-1.62,2.51-1.75,4.26-5.09,5.7-8.07,2.48-5.13,7.38-15.76,8.16-17.44.05-.11-.03-.23-.15-.23h-14.82c-.06,0-.12.04-.15.1l-12.27,27.47c-.03.06-.08.1-.15.1h-17.04c-.09,0-.16-.07-.16-.16v-27.34c0-.09-.07-.16-.16-.16h-13.33c-.09,0-.16.07-.16.16v71.1c0,.09.07.16.16.16h13.33c.09,0,.16-.07.16-.16v-29.79c0-.09.07-.16.16-.16h22.03c1.49-.01,3-.14,4.45-.44,3.18-.65,6.14-2.33,7.57-6.33.07-.19.35-.14.35.06v36.65c0,.09.07.16.16.16h13.33c.09,0,.16-.07.16-.16v-29.79c0-7.63-6.18-13.81-13.81-13.81Z\"/>\n  <path class=\"d\" d=\"M79.75,29.78c.47-.6,1.6-1.56,1.64-2.36.05-.87-.97-1.86-1.3-2.67-.86-2.12-.96-4.67-.32-6.86,1.43-4.89,7.07-6.45,11.38-4.29,3.82,1.91,4.5,6.92,3.3,10.67-.74,2.3-2.43,3.72-4.43,4.54-1.08.44-10.03.99-10.28.97Z\"/>\n</svg>",
    "palette": [
      "#CCCCCC",
      "#0179FB"
    ]
  },
  {
    "id": "kotlin",
    "slug": "kotlin",
    "name": "Kotlin",
    "enName": "Kotlin",
    "svgFile": "kotlin.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#00AFFF",
    "description": "Kotlin（Kotlin）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Kotlin",
      "Kotlin",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "kotlin"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:url(#SVGID_1_);}\n\t.st1{fill:url(#SVGID_2_);}\n\t.st2{fill:url(#SVGID_3_);}\n</style>\n<g id=\"kotlin\">\n\t\n\t\t<linearGradient id=\"SVGID_1_\" gradientUnits=\"userSpaceOnUse\" x1=\"163.2266\" y1=\"886.4724\" x2=\"166.9488\" y2=\"890.1946\" gradientTransform=\"matrix(20 0 0 -20 -3268 17813)\">\n\t\t<stop  offset=\"0.108\" style=\"stop-color:#C757BC\"/>\n\t\t<stop  offset=\"0.173\" style=\"stop-color:#CD5CA9\"/>\n\t\t<stop  offset=\"0.492\" style=\"stop-color:#E8744F\"/>\n\t\t<stop  offset=\"0.716\" style=\"stop-color:#F88316\"/>\n\t\t<stop  offset=\"0.823\" style=\"stop-color:#FF8900\"/>\n\t</linearGradient>\n\t<path class=\"st0\" d=\"M50.2,10L10,52.2V90l40.1-40.2L90,10H50.2z\"/>\n\t\n\t\t<linearGradient id=\"SVGID_2_\" gradientUnits=\"userSpaceOnUse\" x1=\"165.1766\" y1=\"885.4283\" x2=\"166.9909\" y2=\"887.2426\" gradientTransform=\"matrix(20 0 0 -20 -3268 17813)\">\n\t\t<stop  offset=\"0.296\" style=\"stop-color:#00AFFF\"/>\n\t\t<stop  offset=\"0.694\" style=\"stop-color:#5282FF\"/>\n\t\t<stop  offset=\"1\" style=\"stop-color:#945DFF\"/>\n\t</linearGradient>\n\t<path class=\"st1\" d=\"M10,90l40.1-40.2L90,90H10z\"/>\n\t\n\t\t<linearGradient id=\"SVGID_3_\" gradientUnits=\"userSpaceOnUse\" x1=\"163.852\" y1=\"889.046\" x2=\"165.1247\" y2=\"890.3187\" gradientTransform=\"matrix(20 0 0 -20 -3268 17813)\">\n\t\t<stop  offset=\"0.296\" style=\"stop-color:#00AFFF\"/>\n\t\t<stop  offset=\"0.694\" style=\"stop-color:#5282FF\"/>\n\t\t<stop  offset=\"1\" style=\"stop-color:#945DFF\"/>\n\t</linearGradient>\n\t<path class=\"st2\" d=\"M10,10h40.2L10,52.2V10z\"/>\n</g>\n</svg>",
    "palette": [
      "#00AFFF",
      "#5282FF",
      "#945DFF",
      "#C757BC"
    ]
  },
  {
    "id": "kubernetes",
    "slug": "kubernetes",
    "name": "Kubernetes",
    "enName": "Kubernetes",
    "svgFile": "kubernetes.svg",
    "category": "cloud",
    "categoryName": "云原生与基础设施",
    "brandColor": "#326DE6",
    "description": "Kubernetes（Kubernetes）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Kubernetes",
      "Kubernetes",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "云原生与基础设施",
      "kubernetes"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#326DE6;}\n\t.st1{fill:#FFFFFF;}\n</style>\n<g id=\"kubernetes\">\n\t<path class=\"st0\" d=\"M87.1,25.8c-0.5-1.6-1.7-3-3.3-3.8L52.4,7c-0.8-0.4-1.7-0.5-2.6-0.5c-0.8,0-1.7,0-2.6,0.2L15.9,21.8\n\t\tc-1.5,0.7-2.7,2.1-3.1,3.8L5.1,59.5c-0.3,1.7,0.1,3.5,1.1,4.9l21.7,26.9c1.2,1.2,3,2.1,4.7,2.2h34.6c1.9,0.2,3.6-0.6,4.7-2.2\n\t\tl21.7-26.9c1-1.4,1.4-3.2,1.2-4.9L87.1,25.8z\"/>\n\t<path class=\"st1\" d=\"M82.3,58.2L82.3,58.2c-0.1,0-0.2,0-0.2-0.1S81.9,58,81.7,58c-0.4-0.1-0.8-0.1-1.2-0.1c-0.2,0-0.4,0-0.6-0.1\n\t\th-0.1c-1.1-0.1-2.4-0.3-3.5-0.6c-0.3-0.1-0.6-0.4-0.7-0.7c0.1,0,0,0,0,0l0,0l-0.8-0.2c0.4-3,0.2-6.1-0.4-9.1c-0.7-3-2-5.9-3.6-8.4\n\t\tl0.6-0.6l0,0V38c0-0.3,0.1-0.7,0.3-0.9c0.9-0.8,1.9-1.4,2.9-2.1l0,0c0.2-0.1,0.4-0.2,0.6-0.3c0.4-0.2,0.7-0.4,1.1-0.6\n\t\tc0.1-0.1,0.2-0.1,0.3-0.2c0.1-0.1,0-0.1,0-0.2l0,0c0.9-0.7,1.1-2,0.4-2.9c-0.3-0.4-0.9-0.7-1.4-0.7s-1,0.2-1.4,0.5l0,0L74,30.7\n\t\tc-0.1,0.1-0.2,0.2-0.3,0.2c-0.3,0.3-0.6,0.6-0.8,0.9c-0.1,0.2-0.3,0.3-0.4,0.4l0,0c-0.7,0.8-1.6,1.6-2.6,2.3\n\t\tc-0.2,0.1-0.4,0.2-0.6,0.2c-0.1,0-0.3,0-0.4-0.1h-0.1l-0.8,0.5c-0.8-0.8-1.7-1.6-2.6-2.5c-3.8-3-8.5-4.8-13.4-5.4l-0.1-0.8l0,0\n\t\tl0,0.1c-0.3-0.2-0.4-0.5-0.5-0.8c0-1.1,0-2.3,0.2-3.5v-0.1c0-0.2,0.1-0.4,0.1-0.6c0.1-0.4,0.1-0.8,0.2-1.2v-0.6l0,0\n\t\tc0.1-1-0.7-2.1-1.7-2.2c-0.6-0.1-1.2,0.2-1.7,0.7c-0.4,0.4-0.6,0.9-0.6,1.4l0,0v0.5c0,0.4,0.1,0.8,0.2,1.2C48,21.6,48,21.8,48,22\n\t\tv0.1c0.2,1.1,0.2,2.3,0.2,3.5c-0.1,0.3-0.2,0.6-0.5,0.8v0.2l0,0l-0.1,0.8c-1.1,0.1-2.3,0.3-3.5,0.5c-4.8,1-9.3,3.6-12.7,7.2\n\t\tl-0.6-0.4h-0.1c-0.1,0-0.2,0.1-0.4,0.1c-0.2,0-0.4-0.1-0.6-0.2c-0.9-0.7-1.9-1.5-2.6-2.4l0,0c-0.1-0.2-0.3-0.3-0.4-0.4\n\t\tc-0.3-0.3-0.5-0.6-0.8-0.9c-0.1-0.1-0.2-0.1-0.3-0.2c-0.1-0.1-0.1-0.1-0.1-0.1l0,0c-0.4-0.3-0.9-0.5-1.4-0.5\n\t\tc-0.6,0-1.1,0.2-1.4,0.7c-0.6,0.9-0.4,2.2,0.4,2.9l0,0c0.1,0,0.1,0.1,0.1,0.1s0.2,0.2,0.3,0.2c0.3,0.2,0.7,0.4,1.1,0.6\n\t\tc0.2,0.1,0.4,0.2,0.6,0.3l0,0c1,0.6,2.1,1.2,2.9,2.1c0.2,0.2,0.4,0.6,0.3,0.9v-0.1l0,0l0.6,0.6c-0.1,0.2-0.2,0.3-0.3,0.5\n\t\tc-3.2,5-4.5,11-3.6,16.9l-0.8,0.2l0,0c0,0.1-0.1,0.1-0.1,0.1c-0.1,0.3-0.4,0.5-0.7,0.7c-1.1,0.3-2.3,0.5-3.5,0.6l0,0\n\t\tc-0.2,0-0.4,0-0.6,0.1c-0.4,0-0.8,0.1-1.2,0.1c-0.1,0-0.2,0.1-0.4,0.1c-0.1,0-0.1,0-0.2,0.1l0,0c-1.1,0.2-1.9,1.2-1.6,2.4l0,0\n\t\tc0.2,0.9,1.1,1.5,2.1,1.4c0.2,0,0.3,0,0.5-0.1l0,0c0.1,0,0.1,0,0.1-0.1s0.3,0,0.4,0c0.4-0.1,0.8-0.3,1.1-0.4\n\t\tc0.2-0.1,0.4-0.2,0.6-0.2h0.1c1.1-0.4,2.2-0.7,3.4-0.9h0.1c0.3,0,0.6,0.1,0.8,0.3c0.1,0,0.1,0.1,0.1,0.1l0,0l0.9-0.1\n\t\tc1.5,4.7,4.4,9,8.4,12c0.9,0.7,1.7,1.3,2.8,1.9l-0.5,0.7l0,0c0,0.1,0.1,0.1,0.1,0.1c0.2,0.3,0.2,0.7,0.1,1c-0.4,1-1,2.1-1.6,3v0.1\n\t\tc-0.1,0.2-0.2,0.3-0.4,0.5s-0.4,0.6-0.7,1c-0.1,0.1-0.1,0.2-0.2,0.3c0,0,0,0.1-0.1,0.1l0,0c-0.5,1-0.1,2.3,0.8,2.8\n\t\tc0.2,0.1,0.5,0.2,0.7,0.2c0.8,0,1.5-0.5,2-1.2l0,0c0,0,0-0.1,0.1-0.1c0-0.1,0.1-0.2,0.2-0.3c0.1-0.4,0.3-0.7,0.4-1.1l0.2-0.6l0,0\n\t\tc0.3-1.1,0.8-2.2,1.3-3.2c0.2-0.3,0.5-0.5,0.8-0.6c0.1,0,0.1,0,0.1-0.1l0,0L41,76c2.9,1.1,5.9,1.6,9,1.6c1.9,0,3.7-0.2,5.6-0.7\n\t\tc1.1-0.2,2.3-0.6,3.3-0.9l0.4,0.7l0,0c0.1,0,0.1,0,0.1,0.1c0.3,0.1,0.6,0.3,0.8,0.6c0.5,1,1,2.1,1.3,3.2v0.1l0.2,0.6\n\t\tc0.1,0.4,0.2,0.8,0.4,1.1c0.1,0.1,0.1,0.2,0.2,0.3c0,0,0,0.1,0.1,0.1l0,0c0.4,0.7,1.1,1.2,2,1.2c0.3,0,0.5-0.1,0.8-0.2\n\t\tc0.4-0.2,0.8-0.6,0.9-1.1s0.1-1-0.1-1.5l0,0c0-0.1-0.1-0.1-0.1-0.1c0-0.1-0.1-0.2-0.2-0.3c-0.2-0.4-0.4-0.7-0.7-1\n\t\tc-0.1-0.2-0.2-0.3-0.4-0.5v-0.2c-0.7-0.9-1.2-2-1.6-3c-0.1-0.3-0.1-0.7,0.1-1c0-0.1,0.1-0.1,0.1-0.1l0,0l-0.3-0.8\n\t\tc5.2-3.2,9.3-8.1,11.1-14l0.8,0.1l0,0c0.1,0,0.1-0.1,0.1-0.1c0.2-0.2,0.5-0.3,0.8-0.3h0.1c1.1,0.2,2.3,0.5,3.3,0.9h0.1\n\t\tc0.2,0.1,0.4,0.2,0.6,0.2c0.4,0.2,0.7,0.4,1.1,0.5c0.1,0,0.2,0.1,0.4,0.1c0.1,0,0.1,0,0.2,0.1l0,0c0.2,0.1,0.3,0.1,0.5,0.1\n\t\tc0.9,0,1.7-0.6,2.1-1.4C84,59.2,83.2,58.4,82.3,58.2z M52.5,55l-2.8,1.3L47,55l-0.7-3l2-2.5h3.1l2,2.5L52.5,55z M69.3,48.3\n\t\tc0.5,2.2,0.6,4.3,0.4,6.5L60,52l0,0c-0.9-0.2-1.4-1.1-1.2-2.1c0.1-0.3,0.2-0.5,0.4-0.7l7.7-7C68,44.1,68.8,46.1,69.3,48.3z\n\t\t M63.8,38.4l-8.4,6c-0.7,0.4-1.7,0.3-2.3-0.4c-0.2-0.2-0.3-0.4-0.3-0.7l-0.6-10.4C56.7,33.4,60.7,35.3,63.8,38.4L63.8,38.4z\n\t\t M45.1,33.2l2.1-0.4L46.7,43l0,0c0,0.9-0.8,1.6-1.7,1.6c-0.3,0-0.5-0.1-0.8-0.2l-8.5-6.1C38.2,35.8,41.5,34,45.1,33.2z M32.6,42.2\n\t\tl7.6,6.8l0,0c0.7,0.6,0.8,1.6,0.2,2.4c-0.2,0.3-0.4,0.4-0.8,0.5l-10,2.9C29.3,50.4,30.3,46,32.6,42.2z M30.8,59.6L41,57.9\n\t\tc0.8,0,1.6,0.5,1.7,1.3c0.1,0.3,0.1,0.7-0.1,1l0,0l-3.9,9.5C35.2,67.3,32.3,63.7,30.8,59.6z M54.2,72.4c-1.4,0.3-2.9,0.5-4.4,0.5\n\t\tc-2.2,0-4.4-0.4-6.5-1l5-9.2c0.5-0.6,1.3-0.8,2.1-0.4c0.3,0.2,0.5,0.4,0.8,0.7l0,0l4.9,9C55.5,72.1,54.9,72.2,54.2,72.4z\n\t\t M66.7,63.4c-1.5,2.5-3.7,4.6-6.2,6.2l-4-9.7c-0.2-0.8,0.2-1.6,0.9-2c0.3-0.1,0.6-0.2,0.9-0.2l10.3,1.7\n\t\tC68.2,60.9,67.6,62.3,66.7,63.4z\"/>\n</g>\n</svg>",
    "palette": [
      "#326DE6"
    ]
  },
  {
    "id": "kubesphere",
    "slug": "kubesphere",
    "name": "KubeSphere",
    "enName": "KubeSphere",
    "svgFile": "kubesphere.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#00A971",
    "description": "KubeSphere（KubeSphere）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "KubeSphere",
      "KubeSphere",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "kubesphere"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .g {\n        fill: #00a971;\n        fill-rule: evenodd;\n        stroke-width: 0px;\n      }\n    </style>\n  </defs>\n  <polygon id=\"b\" data-name=\"Fill-1\" class=\"g\" points=\"79.46 77.86 59.11 66.07 59.11 89.64 79.46 77.86\"/>\n  <polygon id=\"c\" data-name=\"Fill-2\" class=\"g\" points=\"79.46 22.14 59.11 10.36 59.11 33.93 79.46 22.14\"/>\n  <polygon id=\"d\" data-name=\"Fill-3\" class=\"g\" points=\"30.91 50 49.46 39.19 49.46 5 10.89 27.47 10.89 72.53 49.46 95 49.46 60.81 30.91 50\"/>\n  <polygon id=\"e\" data-name=\"Fill-4\" class=\"g\" points=\"49.46 50 89.11 72.5 89.11 27.5 49.46 50\"/>\n</svg>",
    "palette": [
      "#00A971"
    ]
  },
  {
    "id": "linuxdo",
    "slug": "linuxdo",
    "name": "LINUX DO",
    "enName": "LINUX DO",
    "svgFile": "linuxdo.svg",
    "category": "os",
    "categoryName": "操作系统与生态",
    "brandColor": "#FEB005",
    "description": "LINUX DO（LINUX DO）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "LINUX DO",
      "LINUX DO",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "操作系统与生态",
      "linuxdo"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #feb005;\n      }\n\n      .cls-2 {\n        fill: #efefef;\n      }\n\n      .cls-3 {\n        fill: #1e1e20;\n      }\n    </style>\n  </defs>\n  <circle class=\"cls-2\" cx=\"50\" cy=\"50\" r=\"45\"/>\n  <path class=\"cls-1\" d=\"M50,92.3c16.64,0,31.03-9.61,37.94-23.57H12.06c6.91,13.97,21.3,23.57,37.94,23.57Z\"/>\n  <path class=\"cls-3\" d=\"M50,7.7c-16.64,0-31.03,9.61-37.94,23.57h75.88c-6.91-13.97-21.3-23.57-37.94-23.57Z\"/>\n</svg>",
    "palette": [
      "#FEB005",
      "#EFEFEF",
      "#1E1E20"
    ]
  },
  {
    "id": "logstash",
    "slug": "logstash",
    "name": "Logstash",
    "enName": "Logstash",
    "svgFile": "logstash.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#FEC514",
    "description": "Logstash（Logstash）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Logstash",
      "Logstash",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "logstash"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .i {\n        fill: #fff;\n      }\n\n      .i, .j, .k, .l {\n        fill-rule: evenodd;\n        stroke-width: 0px;\n      }\n\n      .j {\n        fill: #fec514;\n      }\n\n      .k {\n        fill: #00bfb3;\n      }\n\n      .m {\n        mask: url(#d);\n      }\n\n      .l {\n        fill: #343741;\n      }\n    </style>\n    <mask id=\"d\" data-name=\"mask\" x=\"12.03\" y=\"61.25\" width=\"36.56\" height=\"33.75\" maskUnits=\"userSpaceOnUse\">\n      <g id=\"e\" data-name=\"mask-2\">\n        <polygon id=\"f\" data-name=\"path-1\" class=\"i\" points=\"12.03 61.25 48.59 61.25 48.59 95 12.03 95 12.03 61.25\"/>\n      </g>\n    </mask>\n  </defs>\n  <polygon id=\"b\" data-name=\"Fill-1\" class=\"k\" points=\"57.03 95 87.97 95 87.97 61.25 57.03 61.25 57.03 95\"/>\n  <path id=\"c\" data-name=\"Fill-2\" class=\"j\" d=\"M14.84,5h-2.81v56.25h36.56v-22.5c0-18.64-15.11-33.75-33.75-33.75\"/>\n  <g class=\"m\">\n    <path id=\"g\" data-name=\"Fill-4\" class=\"l\" d=\"M12.03,61.25h0c0,18.64,15.11,33.75,33.75,33.75h2.81v-33.75H12.03Z\"/>\n  </g>\n</svg>",
    "palette": [
      "#FEC514",
      "#00BFB3",
      "#343741"
    ]
  },
  {
    "id": "maven",
    "slug": "maven",
    "name": "Maven",
    "enName": "Maven",
    "svgFile": "maven.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#DF592C",
    "description": "Maven（Maven）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Maven",
      "Maven",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "maven"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<g id=\"maven\">\n\t<g id=\"g2\" transform=\"matrix(0.09561334,-0.07017507,0.07017507,0.09561334,132.73733,36.368381)\">\n\t\t<path id=\"path14\" style=\"fill:#F69924;\" d=\"M-633.5-775.1c-11,6.6-29.4,25-51.3,51.6l20.1,38c14.1-20.2,28.5-38.4,43-53.9\n\t\t\tc1.1-1.2,1.7-1.8,1.7-1.8c-0.5,0.7-1.2,1.2-1.7,1.8c-4.7,5.1-18.9,21.7-40.3,54.7c20.6-1.1,52.3-5.3,78.2-9.7\n\t\t\tc7.8-43.1-7.5-62.8-7.5-62.8S-610.7-788.6-633.5-775.1z\"/>\n\t\t<path id=\"path13\" style=\"fill:#DF592C;\" d=\"M-724-587.4c6.2-11.4,12.4-22.6,18.5-33.5c6.4-11.3,13-22.2,19.7-32.9\n\t\t\tc0.4-0.7,0.8-1.3,1.2-1.8c6.6-10.4,13.1-20.4,19.8-30l-20.1-37.8c-1.4,1.8-3,3.7-4.6,5.7c-5.8,7.2-11.8,15-18,23.3\n\t\t\tc-7,9.3-14.1,19.2-21.4,29.6c-6.7,9.6-13.5,19.7-20.4,30.1c-5.8,8.9-11.6,18-17.3,27.3c-0.3,0.4-0.4,0.7-0.7,1.1l26.2,51.6\n\t\t\tC-735.3-565.7-729.6-576.6-724-587.4z\"/>\n\t\t<path id=\"path12\" style=\"fill:#822879;\" d=\"M-843.2-296c-3.4,9.5-7,19.2-10.4,29.2c0,0.1-0.1,0.3-0.1,0.4\n\t\t\tc-0.5,1.4-1.1,2.8-1.4,4.2c-2.4,6.7-4.3,12.7-9.1,26.4c7.8,3.5,13.9,12.7,19.7,23.3c-0.7-10.9-5.1-21.2-13.7-29\n\t\t\tc38,1.7,70.8-7.9,87.7-35.7c1.4-2.5,2.9-5.1,4.2-7.9c-7.8,9.7-17.2,13.9-35.2,12.9h-0.1h0.1c26.4-11.8,39.7-23.3,51.4-42.1\n\t\t\tc2.8-4.5,5.5-9.3,8.3-14.7c-23.1,23.8-49.9,30.5-78.2,25.4l-21.2,2.4C-841.9-299.6-842.5-297.9-843.2-296z\"/>\n\t\t<path id=\"path11\" style=\"fill:#BE2143;\" d=\"M-833.3-343.5c4.6-11.8,9.3-23.8,14.1-35.9c4.6-11.6,9.3-23.1,14.2-34.8\n\t\t\tc4.9-11.7,9.9-23.4,14.9-35.1c5.1-12,10.4-23.8,15.8-35.6c5.3-11.7,10.8-23.4,16.2-35c2-4.2,3.9-8.3,6-12.5\n\t\t\tc3.4-7.1,7-14.2,10.5-21.3c0.1-0.4,0.4-0.8,0.5-1.2l-25.9-51.5c-0.4,0.7-0.8,1.4-1.3,2.1c-6,10-12.2,20.1-18.1,30.5\n\t\t\tc-6,10.5-12,21.2-17.7,32.1c-4.9,9.2-9.6,18.4-14.3,27.7c-0.9,1.8-1.8,3.8-2.8,5.7c-5.7,11.7-10.9,23.1-15.5,34\n\t\t\tc-5.3,12.4-9.9,24.2-13.9,35.4c-2.6,7.4-5.1,14.5-7.4,21.3c-1.8,5.8-3.5,11.7-5.3,17.5c-3.9,13.7-7.2,27.3-10,41l26.3,51.9\n\t\t\tc3.4-9.3,7.1-18.7,10.6-28.3C-835.4-338.1-834.4-340.7-833.3-343.5z\"/>\n\t\t<path id=\"path10\" style=\"fill:#822879;\" d=\"M-873.8-357.3c-3.3,16.6-5.7,33.1-6.8,49.7c0,0.5-0.1,1.2-0.1,1.7\n\t\t\tc-8.1-13.1-30.2-26-30.1-25.9c15.8,22.9,27.7,45.5,29.4,67.7c-8.4,1.7-20-0.8-33.2-5.7c13.9,12.7,24.3,16.3,28.4,17.2\n\t\t\tc-12.7,0.8-26,9.6-39.4,19.7c19.6-8,35.5-11.2,46.8-8.5c-18,50.9-36,107.1-54,166.8c5.5-1.6,8.8-5.4,10.6-10.4\n\t\t\tc3.2-10.8,24.6-81.7,58-174.9c0.9-2.6,2-5.3,2.9-8c0.3-0.8,0.5-1.4,0.8-2.2c3.5-9.7,7.2-19.7,11-30c0.9-2.4,1.7-4.6,2.6-7v-0.1\n\t\t\tl-26.3-51.9C-873.6-358.5-873.7-357.9-873.8-357.3z\"/>\n\t\t<path style=\"fill:#2F2C67;\" d=\"M-933-74.6c5.5-1.6,8.8-5.4,10.6-10.4c1.8-6,9.2-30.8,21.3-67.7l-6.2-4.5\n\t\t\tC-915.8-130.6-924.4-103-933-74.6z\"/>\n\t\t<path id=\"path9\" style=\"fill:#BE2143;\" d=\"M-736.9-550.3c-0.8,1.6-1.4,3-2.2,4.6c-2.2,4.7-4.6,9.5-6.8,14.3\n\t\t\tc-2.5,5.3-5,10.6-7.6,16.2c-1.3,2.8-2.6,5.5-3.9,8.4c-3.9,8.5-7.9,17.3-12,26.4c-5,11.2-10,22.7-15.1,34.8\n\t\t\tc-4.9,11.4-9.9,23.4-14.9,35.6c-4.7,11.7-9.6,23.7-14.5,36.1c-4.3,11-8.7,22.5-13.1,34.2c-0.3,0.5-0.4,1.2-0.7,1.7\n\t\t\tc-4.3,11.6-8.8,23.5-13.3,35.7c-0.1,0.3-0.3,0.5-0.3,0.8l21.2-2.4c-0.4-0.1-0.8-0.1-1.3-0.3c25.4-3.2,59-22.1,80.7-45.5\n\t\t\tc10-10.8,19.1-23.4,27.5-38.2c6.3-11,12.1-23.3,17.7-36.9c4.9-11.8,9.6-24.7,14.1-38.6c-5.8,3-12.5,5.3-19.8,6.8\n\t\t\tc-1.3,0.3-2.6,0.5-3.9,0.8s-2.6,0.4-4.1,0.7l0,0l0,0l0,0c23.7-9.1,38.5-26.5,49.3-48.1c-6.2,4.2-16.3,9.7-28.4,12.5\n\t\t\tc-1.6,0.4-3.3,0.7-5,0.9c-0.4,0-0.8,0.1-1.3,0.1l0,0l0,0l0,0l0,0l0,0c8.1-3.4,15.1-7.2,21.2-11.8c1.3-0.9,2.5-2,3.7-3\n\t\t\tc1.8-1.6,3.5-3.3,5.3-5c1.1-1.2,2.1-2.2,3.2-3.4c2.4-2.8,4.6-5.8,6.6-9.1c0.7-1.1,1.3-2,1.8-3c0.8-1.6,1.6-3,2.2-4.5\n\t\t\tc3.3-6.6,5.9-12.5,8-17.7c1.1-2.6,2-5,2.8-7.2c0.3-0.9,0.7-1.7,0.9-2.6c0.8-2.5,1.6-4.7,2.1-6.7c0.8-2.9,1.3-5.3,1.6-7l0,0l0,0\n\t\t\tc-0.8,0.7-1.7,1.3-2.8,1.8c-7.1,4.2-19.3,8.1-29.2,10l19.5-2.1l-19.5,2.1c-0.1,0-0.3,0-0.4,0.1c-0.9,0.1-2,0.3-3,0.5\n\t\t\tc0.1-0.1,0.4-0.1,0.5-0.3l-66.5,7.2C-736.6-550.7-736.7-550.5-736.9-550.3z\"/>\n\t\t<path id=\"path8\" style=\"fill:#DF592C;\" d=\"M-662-684.7c-5.9,9.1-12.4,19.5-19.3,31c-0.4,0.7-0.8,1.2-1.1,1.8\n\t\t\tc-6,10.1-12.4,21.2-19.1,33.4c-5.8,10.5-11.8,21.7-18.1,33.9c-5.5,10.5-11,21.7-17,33.5l66.5-7.2c19.3-8.9,28-17,36.4-28.6\n\t\t\tc2.2-3.2,4.5-6.6,6.7-10.1c6.8-10.6,13.5-22.3,19.5-34c5.8-11.3,10.9-22.5,14.7-32.5c2.5-6.4,4.5-12.4,5.9-17.6\n\t\t\tc1.2-4.6,2.1-8.9,2.9-13.1C-609.7-689.9-641.3-685.7-662-684.7z\"/>\n\t</g>\n\t<g id=\"g1\" transform=\"matrix(0.13272567,0.01947468,-0.01947468,0.13272567,170.19741,12.570146)\">\n\t\t<path id=\"path7\" style=\"fill:#F69924;\" d=\"M-687.1,65.4c-11,6.6-29.4,25-51.3,51.6l20.1,38c14.1-20.2,28.5-38.4,43-53.9\n\t\t\tc1.1-1.2,1.7-1.8,1.7-1.8c-0.5,0.7-1.2,1.2-1.7,1.8c-4.7,5.1-18.9,21.7-40.3,54.7c20.6-1.1,52.3-5.3,78.2-9.7\n\t\t\tc7.8-43.1-7.5-62.8-7.5-62.8S-664.4,51.8-687.1,65.4z\"/>\n\t\t<path id=\"path6\" style=\"fill:#DF592C;\" d=\"M-777.6,253c6.2-11.4,12.4-22.6,18.5-33.5c6.4-11.3,13-22.2,19.7-32.9\n\t\t\tc0.4-0.7,0.8-1.3,1.2-1.8c6.6-10.4,13.1-20.4,19.8-30l-20.1-37.8c-1.4,1.8-3,3.7-4.6,5.7c-5.8,7.2-11.8,15-18,23.3\n\t\t\tc-7,9.3-14.1,19.2-21.4,29.6c-6.7,9.6-13.5,19.7-20.4,30.1c-5.8,8.9-11.6,18-17.3,27.3c-0.3,0.4-0.4,0.7-0.7,1.1l26.2,51.6\n\t\t\tC-789,274.7-783.3,263.8-777.6,253z\"/>\n\t\t<path id=\"path5\" style=\"fill:#822879;\" d=\"M-896.8,544.4c-3.4,9.5-7,19.2-10.4,29.2c0,0.1-0.1,0.3-0.1,0.4\n\t\t\tc-0.5,1.4-1.1,2.8-1.4,4.2c-2.4,6.7-4.3,12.7-9.1,26.4c7.8,3.5,13.9,12.7,19.7,23.3c-0.7-10.9-5.1-21.2-13.7-29\n\t\t\tc38,1.7,70.8-7.9,87.7-35.7c1.4-2.5,2.9-5.1,4.2-7.9c-7.8,9.7-17.2,13.9-35.2,12.9h-0.1h0.1c26.4-11.8,39.7-23.3,51.4-42.1\n\t\t\tc2.8-4.5,5.5-9.3,8.3-14.7c-23.1,23.8-49.9,30.5-78.2,25.4l-21.2,2.4C-895.5,540.8-896.2,542.5-896.8,544.4z\"/>\n\t\t<path id=\"path4\" style=\"fill:#BE2143;\" d=\"M-887,496.9c4.6-11.8,9.3-23.8,14.1-35.9c4.6-11.6,9.3-23.1,14.2-34.8\n\t\t\tc4.9-11.7,9.9-23.4,14.9-35.1c5.1-12,10.4-23.8,15.8-35.6c5.3-11.7,10.8-23.4,16.2-35c2-4.2,3.9-8.3,6-12.5\n\t\t\tc3.4-7.1,7-14.2,10.5-21.3c0.1-0.4,0.4-0.8,0.5-1.2l-25.9-51.5c-0.4,0.7-0.8,1.4-1.3,2.1c-6,10-12.2,20.1-18.1,30.5\n\t\t\tc-6,10.5-12,21.2-17.7,32.1c-4.9,9.2-9.6,18.4-14.3,27.7c-0.9,1.8-1.8,3.8-2.8,5.7c-5.7,11.7-10.9,23.1-15.5,34\n\t\t\tc-5.3,12.4-9.9,24.2-13.9,35.4c-2.6,7.4-5.1,14.5-7.4,21.3c-1.8,5.8-3.5,11.7-5.3,17.5c-3.9,13.7-7.2,27.3-10,41l26.3,51.9\n\t\t\tc3.4-9.3,7.1-18.7,10.6-28.3C-889.1,502.3-888,499.7-887,496.9z\"/>\n\t\t<path id=\"path3\" style=\"fill:#822879;\" d=\"M-927.5,483.1c-3.3,16.6-5.7,33.1-6.8,49.7c0,0.5-0.1,1.2-0.1,1.7\n\t\t\tc-8.1-13.1-30.2-26-30.1-25.9c15.8,22.9,27.7,45.5,29.4,67.7c-8.4,1.7-20-0.8-33.2-5.7c13.9,12.7,24.3,16.3,28.4,17.2\n\t\t\tc-12.7,0.8-26,9.6-39.4,19.7c19.6-8,35.5-11.2,46.8-8.5c-18,50.9-36,107.1-54,166.8c5.5-1.6,8.8-5.4,10.6-10.4\n\t\t\tc3.2-10.8,24.6-81.7,58-174.9c0.9-2.6,2-5.3,2.9-8c0.3-0.8,0.5-1.4,0.8-2.2c3.5-9.7,7.2-19.7,11-30c0.9-2.4,1.7-4.6,2.6-7v-0.1\n\t\t\tl-26.3-51.9C-927.2,482-927.3,482.5-927.5,483.1z\"/>\n\t\t<path style=\"fill:#2F2C67;\" d=\"M-962.1,686.9c-8.2,25.5-16.4,51.8-24.5,78.9c5.5-1.6,8.8-5.4,10.6-10.4\n\t\t\tc1.8-6.1,9.5-31.7,21.9-69.7L-962.1,686.9z\"/>\n\t\t<path id=\"path2\" style=\"fill:#BE2143;\" d=\"M-790.5,290.1c-0.8,1.6-1.4,3-2.2,4.6c-2.2,4.7-4.6,9.5-6.8,14.3\n\t\t\tc-2.5,5.3-5,10.6-7.6,16.2c-1.3,2.8-2.6,5.5-3.9,8.4c-3.9,8.5-7.9,17.3-12,26.4c-5,11.2-10,22.7-15.1,34.8\n\t\t\tc-4.9,11.4-9.9,23.4-14.9,35.6c-4.7,11.7-9.6,23.7-14.5,36.1c-4.3,11-8.7,22.5-13.1,34.2c-0.3,0.5-0.4,1.2-0.7,1.7\n\t\t\tc-4.3,11.6-8.8,23.5-13.3,35.7c-0.1,0.3-0.3,0.5-0.3,0.8l21.2-2.4c-0.4-0.1-0.8-0.1-1.3-0.3c25.4-3.2,59-22.1,80.7-45.5\n\t\t\tc10-10.8,19.1-23.4,27.5-38.2c6.3-11,12.1-23.3,17.7-36.9c4.9-11.8,9.6-24.7,14.1-38.6c-5.8,3-12.5,5.3-19.8,6.8\n\t\t\tc-1.3,0.3-2.6,0.5-3.9,0.8c-1.3,0.3-2.6,0.4-4.1,0.7l0,0l0,0l0,0c23.7-9.1,38.5-26.5,49.3-48.1c-6.2,4.2-16.3,9.7-28.4,12.5\n\t\t\tc-1.6,0.4-3.3,0.7-5,0.9c-0.4,0-0.8,0.1-1.3,0.1l0,0l0,0l0,0l0,0l0,0c8.1-3.4,15.1-7.2,21.2-11.8c1.3-0.9,2.5-2,3.7-3\n\t\t\tc1.8-1.6,3.5-3.3,5.3-5c1.1-1.2,2.1-2.2,3.2-3.4c2.4-2.8,4.6-5.8,6.6-9.1c0.7-1.1,1.3-2,1.8-3c0.8-1.6,1.6-3,2.2-4.5\n\t\t\tc3.3-6.6,5.9-12.5,8-17.7c1.1-2.6,2-5,2.8-7.2c0.3-0.9,0.7-1.7,0.9-2.6c0.8-2.5,1.6-4.7,2.1-6.7c0.8-2.9,1.3-5.3,1.6-7l0,0l0,0\n\t\t\tc-0.8,0.7-1.7,1.3-2.8,1.8c-7.1,4.2-19.3,8.1-29.2,10l19.4-2.1l-19.4,2.1c-0.1,0-0.3,0-0.4,0.1c-0.9,0.1-2,0.3-3,0.5\n\t\t\tc0.1-0.1,0.4-0.1,0.5-0.3l-66.5,7.2C-790.3,289.7-790.4,290-790.5,290.1z\"/>\n\t\t<path id=\"path1\" style=\"fill:#DF592C;\" d=\"M-715.6,155.8c-5.9,9.1-12.4,19.4-19.3,31c-0.4,0.7-0.8,1.2-1.1,1.8\n\t\t\tc-6,10.1-12.4,21.2-19.1,33.4c-5.8,10.5-11.8,21.7-18.1,33.9c-5.5,10.5-11,21.7-17,33.5l66.5-7.2c19.3-8.9,28-17,36.4-28.6\n\t\t\tc2.2-3.2,4.5-6.6,6.7-10.1c6.8-10.6,13.5-22.3,19.4-34c5.8-11.3,10.9-22.5,14.7-32.5c2.5-6.4,4.5-12.4,5.9-17.6\n\t\t\tc1.2-4.6,2.1-8.9,2.9-13.1C-663.3,150.5-695,154.7-715.6,155.8z\"/>\n\t</g>\n</g>\n</svg>",
    "palette": [
      "#DF592C",
      "#822879",
      "#BE2143",
      "#F69924"
    ]
  },
  {
    "id": "mdn",
    "slug": "mdn",
    "name": "MDN",
    "enName": "MDN",
    "svgFile": "mdn.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#2075BC",
    "description": "MDN（MDN）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "MDN",
      "MDN",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "mdn"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:url(#SVGID_1_);}\n\t.st1{fill:url(#SVGID_2_);}\n\t.st2{fill:url(#SVGID_3_);}\n\t.st3{fill:url(#SVGID_4_);}\n\t.st4{fill:url(#SVGID_5_);}\n\t.st5{fill:#FFFFFF;}\n\t.st6{fill:#F2F2F2;}\n</style>\n<g id=\"mdn\">\n\t\n\t\t<linearGradient id=\"SVGID_1_\" gradientUnits=\"userSpaceOnUse\" x1=\"385.8656\" y1=\"804.9426\" x2=\"385.8656\" y2=\"804.9786\" gradientTransform=\"matrix(2499.9646 0 0 -2205.0469 -964600.3125 1775025.875)\">\n\t\t<stop  offset=\"0\" style=\"stop-color:#2075BC\"/>\n\t\t<stop  offset=\"1\" style=\"stop-color:#29AAE1\"/>\n\t</linearGradient>\n\t<path class=\"st0\" d=\"M72.5,10.3L72.5,10.3L72.5,10.3l-0.1,0v0l-22.4,9l-22.4-9v0l0,0l-0.1,0v0L5,19.3v70.3l22.5-8.6l22.4,8.6v0h0.1\n\t\tv0l22.4-8.6L95,89.7V19.3L72.5,10.3z\"/>\n\t\n\t\t<linearGradient id=\"SVGID_2_\" gradientUnits=\"userSpaceOnUse\" x1=\"385.4103\" y1=\"804.9426\" x2=\"385.4103\" y2=\"804.9786\" gradientTransform=\"matrix(626.9442 0 0 -2205.0469 -241614.4688 1775025.875)\">\n\t\t<stop  offset=\"0\" style=\"stop-color:#0A6AA8\"/>\n\t\t<stop  offset=\"1\" style=\"stop-color:#1699C8\"/>\n\t</linearGradient>\n\t<path class=\"st1\" d=\"M5,19.3v70.3l22.6-8.6V10.3L5,19.3z\"/>\n\t\n\t\t<linearGradient id=\"SVGID_3_\" gradientUnits=\"userSpaceOnUse\" x1=\"384.4532\" y1=\"804.9426\" x2=\"384.4532\" y2=\"804.9786\" gradientTransform=\"matrix(627.9208 0 0 -2205.0469 -241367.4219 1775025.875)\">\n\t\t<stop  offset=\"0\" style=\"stop-color:#2075BC\"/>\n\t\t<stop  offset=\"1\" style=\"stop-color:#29AAE1\"/>\n\t</linearGradient>\n\t<path class=\"st2\" d=\"M50.1,19.3v70.3l-22.6-8.6V10.3L50.1,19.3z\"/>\n\t\n\t\t<linearGradient id=\"SVGID_4_\" gradientUnits=\"userSpaceOnUse\" x1=\"383.4952\" y1=\"804.9426\" x2=\"383.4952\" y2=\"804.9786\" gradientTransform=\"matrix(627.9208 0 0 -2205.0469 -240743.4062 1775025.875)\">\n\t\t<stop  offset=\"0\" style=\"stop-color:#0A6AA8\"/>\n\t\t<stop  offset=\"1\" style=\"stop-color:#1699C8\"/>\n\t</linearGradient>\n\t<path class=\"st3\" d=\"M49.9,19.3v70.3l22.6-8.6V10.3L49.9,19.3z\"/>\n\t\n\t\t<linearGradient id=\"SVGID_5_\" gradientUnits=\"userSpaceOnUse\" x1=\"382.5303\" y1=\"804.9426\" x2=\"382.5303\" y2=\"804.9786\" gradientTransform=\"matrix(626.9442 0 0 -2205.0469 -239741.4531 1775025.875)\">\n\t\t<stop  offset=\"0\" style=\"stop-color:#2075BC\"/>\n\t\t<stop  offset=\"1\" style=\"stop-color:#29AAE1\"/>\n\t</linearGradient>\n\t<path class=\"st4\" d=\"M95,19.3v70.3l-22.6-8.6V10.3L95,19.3z\"/>\n\t<path class=\"st5\" d=\"M82.3,51.4c-0.8-2.4-0.6-6.4-1-7c-2.6-3.6-12.2-4.3-16.6-9c0.8-2.4-0.8-4.3-2.4-5.8c-2.4-1.7-5.7-0.9-8.2-0.3\n\t\tc-2.9-0.6-5.6-1.7-8.3-2.5c-6.3-0.7-12.4,3.7-12.4,3.7c-4.5,2.8-11.5,8.7-14.8,12.1c0.8,0.1,1.7-0.5,2.6-0.6l6.4-1.7\n\t\tc-2.7,2.2-8.3,6.1-9.9,9.1c2-0.7,6.2-3,8.3-3.2c-1.8,1.6-5.6,4.7-6.9,6.6c0.1,0.1,0,0.2,0.1,0.4c1.6-0.9,5.4-3.1,7.1-3.3\n\t\tc-1.8,1.9-5.1,5.4-5.8,7.8c1.5-1,5.4-3.1,7.1-3.7c-0.4,0.9-1.3,1.7-1.8,2.6c-0.8,1.3-2.6,2.8-2.7,4.4c1.4-1.3,3.1-2.4,4.7-3.3\n\t\tc-0.8,1.6-2.1,2.9-2.5,4.7c1.1-1.1,3.2-1.6,4.6-2.1l-0.2,0.2c-0.1,0.1-1.7,1.2-2.8,2.5c1-0.1,0.2-0.2,1.5,0.1l0.7,0\n\t\tc-0.3,0.2-0.7,0.4-1.1,0.6c-0.6,0.3-1.2,0.7-1.9,1c2.7,3.4,6,6.1,9.7,8c4.9,2.4,10.3,3.2,15.7,2.6l-0.2-0.9\n\t\tc-0.1-0.4-0.2-0.8-0.4-1.1c0,0,0,0,0-0.1c1.8-3.4,0.9-9.3,5.6-11.6c3.2-1.6,3.6-2.5,7.2-1.8c2,0.4,6.3,1.9,8.3,1.4\n\t\tc1.9-1.1,2.8-1.5,4.4-2.7c2,0.4,2.7,0.2,3.4-0.9c-0.7,0.9,1.3-3.7,2.1-5.4L82.3,51.4L82.3,51.4z\"/>\n\t<path class=\"st6\" d=\"M27,63.4c0.8,0,0.5-0.1,0.9,0v-0.9C27.6,62.7,27.3,63,27,63.4L27,63.4z M17.7,49.7c2-0.7,6.2-3,8.3-3.2\n\t\tc-1.8,1.6-5.6,4.7-6.9,6.6c0.1,0.1,0,0.2,0.1,0.4c1.6-0.9,5.4-3.1,7.1-3.3c-1.8,1.9-5.1,5.4-5.8,7.8c1.5-1,5.4-3.1,7.1-3.7\n\t\tc-0.4,0.9-1.3,1.7-1.8,2.6c-0.8,1.3-2.6,2.8-2.7,4.4c1.4-1.3,3.1-2.4,4.7-3.3c-0.8,1.6-2.1,2.9-2.5,4.7c0.6-0.6,1.6-1.1,2.6-1.4\n\t\tV34.6c-3.5,2.7-7.2,5.9-9.3,8.2c0.8,0.1,1.7-0.5,2.6-0.6l6.4-1.7C25,42.7,19.4,46.6,17.7,49.7z M28,64.1c-0.6,0.3-1.2,0.6-1.8,0.9\n\t\tc0.6,0.7,1.2,1.4,1.8,2.1V64.1L28,64.1z M72.4,39.9c-2.9-1.1-5.8-2.4-7.7-4.5c0.8-2.4-0.8-4.3-2.4-5.8c-2.4-1.7-5.7-0.9-8.2-0.3\n\t\tc-1.4-0.3-2.8-0.7-4.1-1.1v47.5c0.5,0,1-0.1,1.5-0.1l-0.2-0.9c-0.1-0.4-0.2-0.8-0.4-1.1c0,0,0,0,0-0.1c1.8-3.4,0.9-9.3,5.6-11.6\n\t\tc3.2-1.6,3.6-2.5,7.2-1.8c2,0.4,6.3,1.9,8.3,1.4c0.1,0,0.2-0.1,0.3-0.1L72.4,39.9L72.4,39.9z\"/>\n</g>\n</svg>",
    "palette": [
      "#2075BC",
      "#29AAE1",
      "#0A6AA8",
      "#1699C8"
    ]
  },
  {
    "id": "mongodb",
    "slug": "mongodb",
    "name": "MongoDB",
    "enName": "MongoDB",
    "svgFile": "mongodb.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#00684A",
    "description": "MongoDB（MongoDB）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "MongoDB",
      "MongoDB",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "mongodb"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #00684a;\n        stroke-width: 0px;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-1\" d=\"M57.7,15c-3.7-4.5-7-9-7.6-10,0,0-.2,0-.2,0-.7.9-3.9,5.5-7.6,10-32.1,41.3,5.1,69.3,5.1,69.3l.3.2c.3,4.3,1,10.5,1,10.5h2.8s.7-6.2,1-10.5l.3-.2s37.2-27.9,5.1-69.2ZM50,83.7s-1.7-1.4-2.1-2.2h0c0,0,2-45.1,2-45.1,0-.1.2-.1.2,0l2,45h0c-.5.8-2.1,2.2-2.1,2.2Z\"/>\n</svg>",
    "palette": [
      "#00684A"
    ],
    "darkSvgFile": "mongodb_on_dark.svg",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #00ed64;\n        stroke-width: 0px;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-1\" d=\"M57.7,15c-3.7-4.5-7-9-7.6-10,0,0-.2,0-.2,0-.7.9-3.9,5.5-7.6,10-32.1,41.3,5.1,69.3,5.1,69.3l.3.2c.3,4.3,1,10.5,1,10.5h2.8s.7-6.2,1-10.5l.3-.2s37.2-27.9,5.1-69.2ZM50,83.7s-1.7-1.4-2.1-2.2h0c0,0,2-45.1,2-45.1,0-.1.2-.1.2,0l2,45h0c-.5.8-2.1,2.2-2.1,2.2Z\"/>\n</svg>"
  },
  {
    "id": "mongodb_on_dark",
    "slug": "mongodb_on_dark",
    "name": "MongoDB（暗色模式）",
    "enName": "Mongodb_on_dark",
    "svgFile": "mongodb_on_dark.svg",
    "darkSvgFile": "mongodb_on_dark.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#00ED64",
    "description": "MongoDB（暗色模式）（Mongodb_on_dark）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "MongoDB（暗色模式）",
      "Mongodb_on_dark",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "mongodb_on_dark"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #00ed64;\n        stroke-width: 0px;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-1\" d=\"M57.7,15c-3.7-4.5-7-9-7.6-10,0,0-.2,0-.2,0-.7.9-3.9,5.5-7.6,10-32.1,41.3,5.1,69.3,5.1,69.3l.3.2c.3,4.3,1,10.5,1,10.5h2.8s.7-6.2,1-10.5l.3-.2s37.2-27.9,5.1-69.2ZM50,83.7s-1.7-1.4-2.1-2.2h0c0,0,2-45.1,2-45.1,0-.1.2-.1.2,0l2,45h0c-.5.8-2.1,2.2-2.1,2.2Z\"/>\n</svg>",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #00ed64;\n        stroke-width: 0px;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-1\" d=\"M57.7,15c-3.7-4.5-7-9-7.6-10,0,0-.2,0-.2,0-.7.9-3.9,5.5-7.6,10-32.1,41.3,5.1,69.3,5.1,69.3l.3.2c.3,4.3,1,10.5,1,10.5h2.8s.7-6.2,1-10.5l.3-.2s37.2-27.9,5.1-69.2ZM50,83.7s-1.7-1.4-2.1-2.2h0c0,0,2-45.1,2-45.1,0-.1.2-.1.2,0l2,45h0c-.5.8-2.1,2.2-2.1,2.2Z\"/>\n</svg>",
    "palette": [
      "#00ED64"
    ]
  },
  {
    "id": "mssql",
    "slug": "mssql",
    "name": "Microsoft SQL Server",
    "enName": "Microsoft SQL Server",
    "svgFile": "mssql.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#909CA9",
    "description": "Microsoft SQL Server（Microsoft SQL Server）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Microsoft SQL Server",
      "Microsoft SQL Server",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "mssql"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .f {\n        fill: url(#c);\n      }\n\n      .f, .g, .h {\n        stroke-width: 0px;\n      }\n\n      .g {\n        fill: url(#b);\n      }\n\n      .h {\n        fill: url(#d);\n      }\n    </style>\n    <linearGradient id=\"b\" data-name=\"b5\" x1=\"-4649.46\" y1=\"-2405.97\" x2=\"-4477.95\" y2=\"-2507.31\" gradientTransform=\"translate(199.13 177.53) scale(.04)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\"0\" stop-color=\"#909ca9\"/>\n      <stop offset=\"1\" stop-color=\"#ededee\"/>\n    </linearGradient>\n    <linearGradient id=\"c\" data-name=\"c4\" x1=\"-4645.61\" y1=\"-4315.98\" x2=\"-4507.61\" y2=\"-4315.98\" gradientTransform=\"translate(199.13 177.53) scale(.04)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\"0\" stop-color=\"#939fab\"/>\n      <stop offset=\"1\" stop-color=\"#dcdee1\"/>\n    </linearGradient>\n    <radialGradient id=\"d\" data-name=\"d2\" cx=\"-10611.97\" cy=\"-7986.34\" fx=\"-10611.97\" fy=\"-7986.34\" r=\"183.22\" gradientTransform=\"translate(-249.65 -603.48) rotate(-171.46) scale(.04 .07) skewX(-.19)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\"0\" stop-color=\"#ee352c\"/>\n      <stop offset=\"1\" stop-color=\"#a91d22\"/>\n    </radialGradient>\n  </defs>\n  <path class=\"g\" d=\"M60.8,47.01l-18.02,5.89-15.68,6.92-4.39,1.16c-1.12,1.06-2.29,2.14-3.56,3.23-1.39,1.2-2.68,2.29-3.68,3.08-1.1.87-2.74,2.51-3.57,3.54-1.24,1.55-2.22,3.2-2.64,4.47-.75,2.29-.38,4.6,1.06,6.74,1.85,2.72,5.54,5.5,9.85,7.4,2.19.97,5.89,2.21,8.66,2.9,4.62,1.17,13.56,2.44,18.47,2.63.99.04,2.33.04,2.38,0,.11-.07.87-1.53,1.76-3.34,3.02-6.17,5.2-11.96,6.39-16.91.71-3,1.27-6.99,1.63-11.72.1-1.32.14-5.75.05-7.25-.12-2.45-.34-4.44-.68-6.39-.05-.29-.07-.55-.04-.56.05-.04.22-.1,2.44-.74l-.45-1.06h0s0,0,0,0h0ZM56.69,49.43c.16,0,.6,4.18.71,6.83.03.56.01.93-.01.93-.11,0-2.3-1.29-3.87-2.27-1.36-.86-3.95-2.57-4.36-2.9-.14-.1-.12-.11.99-.49,1.89-.64,6.39-2.08,6.54-2.08ZM47.51,52.45c.12,0,.44.18,1.19.64,2.81,1.76,6.62,3.88,8.26,4.59.5.22.56.14-.6.93-2.48,1.69-5.57,3.35-9.36,5.03-.67.3-1.23.53-1.24.53-.03,0,.05-.34.16-.75.91-3.39,1.43-6.83,1.46-9.58q.01-1.36.14-1.4s-.01.01,0,.01h0ZM45.61,53.17c.08.08.03,3.13-.08,3.96-.25,1.99-.63,3.84-1.25,5.93-.15.5-.29.93-.31.95-.05.07-1.92-1.76-2.53-2.47-1.06-1.23-1.89-2.45-2.51-3.65-.31-.61-.8-1.81-.76-1.85.22-.15,7.4-2.93,7.45-2.87h0ZM36.7,56.67s.03,0,.04.01c.03.03.12.25.2.49.44,1.19,1.42,2.93,2.26,4.05.93,1.23,2.14,2.53,3.15,3.39.33.27.63.53.67.57.08.08.11.07-2.11.91-2.57.98-5.38,1.96-8.6,3-.77.25-1.54.5-2.3.75-.12.04-.08-.03.27-.59,1.59-2.49,4.02-7.38,5.38-10.84.23-.6.46-1.2.5-1.34.05-.19.12-.26.3-.35.1-.03.19-.05.23-.05h0ZM33.98,57.8s-.65,1.48-1.34,2.82c-1.32,2.57-2.77,5.11-4.7,8.19-.33.53-.64,1.02-.68,1.08-.07.1-.1.07-.31-.35-.46-.91-.84-2.08-1.05-3.16-.2-1.06-.16-2.92.07-4.06.18-.84.16-.83.57-1.04,1.74-.89,7.38-3.53,7.44-3.47h0ZM57.48,58.76v.57c0,3.04-.33,7.21-.8,10.24-.08.53-.15.97-.16.98,0,0-.4-.11-.86-.25-2.04-.64-4.26-1.58-6.27-2.68-1.32-.72-3.24-1.91-3.19-1.96.01-.01.59-.31,1.25-.67,2.67-1.39,5.23-2.89,7.45-4.37.83-.56,2.08-1.46,2.36-1.7l.22-.16h0ZM23.69,62.79c.05,0,.04.11-.04.6-.05.35-.12,1.01-.15,1.46-.11,1.99.22,3.46,1.2,5.48.27.56.49,1.02.48,1.04-.1.08-9.11,2.72-11.95,3.5-.84.23-1.58.44-1.63.45-.1.03-.11.01-.07-.22.31-2,1.84-4.62,3.96-6.83,1.42-1.47,2.55-2.33,4.48-3.43,1.39-.79,3.53-1.98,3.69-2.03,0-.01.01-.01.03-.01h0ZM44.94,66.59s.34.16.74.4c2.92,1.69,6.98,3.26,10.44,4.06l.31.07-.44.24c-1.81,1.01-7.77,3.49-13.85,5.76-.89.33-1.76.65-1.92.72-.16.07-.31.11-.31.1s.25-.49.56-1.08c1.7-3.19,3.42-7.07,4.29-9.77.11-.26.18-.49.19-.5h0ZM42.78,67.3s-.1.3-.23.63c-1.19,2.87-2.74,6.01-4.73,9.52-.5.9-.93,1.62-.94,1.62s-.42-.25-.91-.55c-2.89-1.77-5.45-3.95-7.12-6.06l-.25-.3,1.24-.34c4.44-1.21,8.21-2.52,11.96-4.13.53-.22.97-.4.98-.4ZM56.24,72s.01.01,0,0c.01.31-.68,3.12-1.25,5.15-.48,1.7-.89,3.04-1.63,5.39-.33,1.04-.61,1.89-.63,1.89s-.1-.01-.18-.04c-4.05-.74-7.67-1.76-11.08-3.12-.95-.38-2.32-.99-2.4-1.06-.03-.03.79-.41,1.83-.86,6.2-2.71,12.63-5.79,14.84-7.11.26-.16.46-.25.5-.25h0ZM25.16,73.06s-1.7,2.52-4.13,5.91c-.84,1.19-1.83,2.57-2.19,3.09-.37.52-.93,1.34-1.24,1.83l-.57.89-.61-.52c-.72-.6-1.98-1.88-2.53-2.59-1.17-1.46-1.96-3-2.28-4.4-.15-.65-.15-.98-.01-1.02.2-.05,3.84-.91,7.25-1.7,1.89-.44,4.09-.95,4.88-1.14.79-.19,1.43-.34,1.44-.34h0ZM26.91,73.73l.44.49c1.96,2.19,3.96,3.81,6.39,5.23.44.25.76.46.74.48-.1.07-8.42,3.02-12.27,4.36-2.17.76-3.95,1.38-3.96,1.38s-.14-.08-.27-.18l-.25-.18.4-.57c1.28-1.85,2.89-3.88,6.39-8.11l2.41-2.9h0ZM37.78,81.51s.61.2,1.35.48c1.77.67,3.17,1.09,5.05,1.57,2.32.59,5.67,1.16,7.64,1.32.3.03.46.05.41.1-.1.05-2.1.72-3.57,1.19-2.34.74-9.5,2.85-15.33,4.52-1.08.31-2,.57-2.06.59-.14.03-.59-.1-.59-.15,0-.03.33-.45.72-.91,1.96-2.34,3.91-4.96,5.53-7.44.45-.68.83-1.24.83-1.25h0ZM35.38,81.58s-.95,1.57-2.64,4.24c-.72,1.13-1.53,2.41-1.81,2.86-.27.44-.68,1.12-.91,1.5l-.4.69-.2-.05c-.49-.14-3.94-1.35-4.85-1.72-1.13-.45-2.3-.99-3.17-1.46-1.09-.59-2.45-1.46-2.34-1.48.03-.01,1.89-.52,4.14-1.13,5.97-1.62,9.28-2.56,11.44-3.24.4-.12.74-.22.75-.2h0ZM52.34,85.56h.01c.05.14-2.15,6.27-2.96,8.2-.18.44-.24.55-.34.53-.23-.01-3.43-.46-5.38-.75-3.39-.52-9.09-1.51-10.52-1.84l-.33-.07,2.03-.46c4.36-.98,6.46-1.51,8.58-2.17,2.68-.82,5.34-1.84,8.02-3.09.42-.19.78-.34.87-.35h0Z\"/>\n  <path class=\"f\" d=\"M42.22,5c-.3-.04-5.14,1.7-8.26,2.97-4.21,1.72-7.48,3.35-9.5,4.77-.75.53-1.69,1.47-1.84,1.84-.05.14-.08.3-.08.46l1.83,1.73,4.35,1.39,10.34,1.85,11.82,2.03.12-1.02s-.07-.01-.11-.01l-1.55-.25-.31-.56c-1.61-2.83-3.38-6.35-4.41-8.72-.8-1.84-1.57-3.96-1.99-5.49-.23-.93-.26-.98-.41-.99h0s0,0,0,0h0ZM42,5.7h.01s.07.4.12.84c.23,1.91.65,3.75,1.32,5.74.5,1.5.5,1.42-.08,1.24-1.39-.38-7.62-1.46-12.12-2.08-.72-.1-1.34-.19-1.34-.2-.05-.05,3.26-1.78,4.71-2.47,1.87-.86,6.99-3,7.37-3.07ZM28.87,11.8l.53.18c2.89.98,10.15,2.37,14.15,2.7.45.04.83.08.84.08.01.01-.37.22-.86.45-1.93.97-4.06,2.15-5.53,3.07-.44.27-.83.49-.89.49s-.34-.05-.64-.1l-.54-.08-1.36-1.34c-2.4-2.33-4.28-4.13-5-4.81l-.71-.64ZM28.32,12.22l1.92,2.4c1.05,1.32,2.11,2.62,2.34,2.9.23.29.42.52.41.53-.05.04-2.78-.49-4.22-.82-1.48-.34-2.1-.5-3.01-.79l-.75-.25v-.19c.01-.91,1.17-2.28,3.13-3.66l.18-.12ZM44.64,15.49c.05,0,.12.12.29.49.46,1.02,1.91,3.77,2.26,4.3.11.18.3.19-1.62-.12-4.62-.75-6.1-.99-6.1-1.02,0-.01.14-.11.31-.2,1.43-.79,2.87-1.8,4.16-2.87.31-.26.6-.5.65-.55.01-.03.04-.04.05-.03Z\"/>\n  <path class=\"h\" d=\"M22.72,14.39s-.3.48-.01,1.19c.18.44.69.97,1.28,1.51,0,0,6.06,5.91,6.8,6.76,3.35,3.87,4.81,7.68,4.95,12.94.08,3.38-.56,6.35-2.15,9.8-2.83,6.19-8.81,13.01-18.04,20.58l1.35-.45c.87-.65,2.06-1.35,4.84-2.87,6.42-3.52,13.64-6.74,22.49-10.07,12.75-4.8,33.72-10.41,45.65-12.23l1.24-.19-.19-.3c-1.09-1.69-1.84-2.74-2.74-3.86-2.62-3.24-5.79-5.87-9.67-8.05-5.34-2.98-12.25-5.31-20.99-7.04-1.65-.33-5.27-.95-8.21-1.4-6.24-.97-10.27-1.63-14.71-2.4-1.59-.27-3.98-.68-5.56-1.02-.82-.18-2.38-.55-3.61-.97-.98-.38-2.4-.76-2.7-1.92h0ZM26.24,17.79s.23.07.52.16c.52.18,1.19.38,1.98.6.6.16,1.2.32,1.8.48.82.2,1.5.4,1.51.4.1.1,1.47,4.5,1.93,6.18.18.64.31,1.19.3,1.19-.01.01-.16-.22-.34-.53-1.59-2.81-4.11-5.65-7.03-7.94-.38-.27-.67-.52-.67-.53ZM32.94,19.65c.07,0,.37.04.74.12,2.32.52,6.47,1.31,9.13,1.76.45.07.8.15.8.18s-.16.12-.37.23c-.45.23-2.26,1.31-2.86,1.72-1.51,1.01-2.87,2.1-3.86,3.08-.4.4-.74.72-.74.72,0,0-.08-.23-.15-.52-.49-1.89-1.51-4.7-2.44-6.68-.15-.31-.27-.6-.27-.63,0,.03,0,.01.01.01h0ZM44.74,21.89c.08.03.22.49.49,1.51.5,1.98.74,4.18.65,6.24-.03.57-.05,1.1-.08,1.17l-.04.14-.71-.23c-1.46-.46-3.83-1.16-5.86-1.73-1.16-.31-2.1-.6-2.1-.63,0-.08,1.69-1.77,2.41-2.41,1.38-1.21,5.11-4.1,5.23-4.06h0ZM45.68,22.03s5.64.93,8.19,1.42c1.89.37,4.65.94,4.81,1.01.08.03-.2.19-1.12.6-3.6,1.62-6.27,3.08-8.92,4.85-.69.46-1.28.84-1.29.84s-.03-.39-.03-.87c0-2.59-.52-5.2-1.47-7.41-.1-.22-.18-.42-.16-.44ZM60.16,24.89s-.14,1.14-.3,1.8c-.49,2.03-1.81,5.04-3.43,7.87-.29.5-.55.91-.57.93-.03.01-.39-.19-.82-.44-1.58-.93-3.38-1.8-5.34-2.62-.54-.23-1.02-.42-1.04-.45-.1-.08,4.29-2.98,6.61-4.37,1.84-1.12,4.84-2.78,4.89-2.72ZM61.2,25.05c.12,0,2.6.68,3.9,1.06,3.2.95,6.88,2.3,9.28,3.39l.99.45-.69.16c-5.86,1.35-10.87,2.9-15.71,4.86-.4.16-.75.3-.78.3s.11-.31.29-.69c1.46-3.09,2.4-6.32,2.63-9.07.01-.26.05-.46.1-.46h0ZM36.51,30.72s1.93.41,2.96.69c1.55.44,4.85,1.54,4.85,1.62,0,.01-.37.33-.8.71-1.78,1.48-3.5,3.05-5.56,5.04-.61.59-1.13,1.06-1.16,1.06s-.04-.08-.03-.19c.31-2.29.25-5.23-.19-8.21-.04-.38-.08-.71-.07-.72ZM76.31,30.76s-.87,1.44-1.44,2.25c-.82,1.17-2.02,2.72-4.73,6.13-1.43,1.8-3.04,3.83-3.57,4.51-.55.68-.99,1.25-1.01,1.25s-.19-.25-.38-.54c-1.53-2.29-3.35-4.29-5.52-6.09-.41-.34-.86-.71-1.01-.82-.15-.11-.27-.22-.27-.23,0-.04,2.32-1.04,4.07-1.74,3.08-1.25,7.27-2.75,10.42-3.72,1.65-.52,3.41-1.02,3.43-.99h0ZM77.35,31.03c.05-.01.38.15.78.38,3.31,1.89,6.55,4.33,9.11,6.84.72.71,2.51,2.56,2.48,2.57,0,0-.63.05-1.36.11-5.74.44-13.08,1.65-20.14,3.35-.48.11-.9.2-.93.2s.5-.53,1.17-1.17c4.14-3.99,6.04-6.51,8.27-11.01.31-.67.59-1.24.61-1.28t0,0h0ZM47.02,34.14c.19.04,1.96.87,3.3,1.54,1.23.61,3.07,1.59,3.16,1.68.01.01-.64.35-1.44.75-2.56,1.28-4.75,2.49-7.04,3.88-.65.4-1.2.72-1.21.72-.05,0-.04-.05.33-.72,1.23-2.23,2.21-4.9,2.77-7.51.05-.2.11-.34.15-.34h0ZM45.24,34.47s-.42,1.72-.71,2.63c-.56,1.73-1.5,3.9-2.41,5.53-.22.38-.55.94-.72,1.25l-.34.54-.76-.74c-.89-.86-1.61-1.39-2.53-1.87-.37-.19-.65-.35-.65-.38,0-.11,2.33-2.22,4.11-3.75,1.28-1.1,3.98-3.27,4.02-3.23h0ZM56.07,38.92l.67.44c1.53.99,3.32,2.32,4.7,3.47.78.64,2.27,1.99,2.57,2.32l.16.18-1.1.31c-6.24,1.73-11.06,3.27-16.69,5.34-.63.23-1.16.42-1.2.42-.08,0-.15.07,1.25-1.23,3.6-3.31,6.78-6.96,9.15-10.52l.48-.74h0ZM53.23,39.63s-1.84,2.66-2.96,4.14c-1.34,1.77-3.71,4.74-5.34,6.68-.68.8-1.27,1.47-1.29,1.49-.04.01-.05-.19-.05-.5,0-1.65-.42-3.41-1.16-4.9-.31-.63-.37-.78-.3-.84.26-.23,4.22-2.49,6.73-3.84,1.69-.9,4.33-2.23,4.37-2.21h0ZM36.01,43.85s.35.16.71.35c.87.48,1.65,1.01,2.34,1.58.03.03-.33.31-.79.65-1.29.93-3.26,2.41-4.4,3.32-1.2.95-1.24.98-1.1.78.9-1.38,1.35-2.15,1.83-3.15.42-.89.84-1.93,1.14-2.85.11-.4.25-.69.27-.69h0ZM40.6,47.45c.07-.01.15.11.52.65.78,1.16,1.38,2.71,1.53,3.96l.03.27-1.87.72c-3.34,1.29-6.42,2.57-8.5,3.53-.59.27-1.61.76-2.27,1.09-.67.34-1.21.6-1.21.59s.42-.33.94-.71c4.07-2.96,7.6-6.2,10.24-9.44.29-.34.55-.65.57-.67h.03s0,0,0,0ZM38.49,47.97c.05.05-1.5,1.81-2.56,2.89-2.63,2.68-5.23,4.78-8.46,6.83-.41.26-.78.49-.82.52-.1.05.03-.08,1.44-1.62.9-.97,1.58-1.78,2.36-2.79.52-.67.61-.76,1.36-1.29,2-1.44,6.62-4.58,6.68-4.52Z\"/>\n</svg>",
    "palette": [
      "#909CA9",
      "#EDEDEE",
      "#939FAB",
      "#DCDEE1"
    ]
  },
  {
    "id": "mybatis",
    "slug": "mybatis",
    "name": "MyBatis",
    "enName": "MyBatis",
    "svgFile": "mybatis.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#6D5656",
    "description": "MyBatis（MyBatis）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "MyBatis",
      "MyBatis",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "mybatis"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#1A1A1A;}\n\t.st1{fill:url(#path3057-6_1_);}\n\t.st2{fill:url(#path3055_1_);}\n\t.st3{fill:url(#path3057_1_);}\n\t.st4{fill:#D40000;}\n\t.st5{fill:#FFFFFF;}\n</style>\n<g id=\"mybatis\">\n\t<g>\n\t\t<path id=\"path3014_1_\" class=\"st0\" d=\"M85.7,41.7c6.2,1.8,6.2,1.8,6.2,1.8l-5.8,1.7l4,1.7l-4.2,0.8L85.7,41.7z\"/>\n\t\t<path d=\"M85.1,48.7l-0.1-3l-1.4-0.6l1.4-0.4l-0.1-4.1l10.2,3l-6.3,1.9l4.4,1.8L85.1,48.7z M86.7,46.5l0,0.2l0.3-0.1L86.7,46.5z\n\t\t\t M86.6,42.9l0,1.3l2.2-0.6L86.6,42.9z\"/>\n\t</g>\n\t\n\t\t<linearGradient id=\"path3057-6_1_\" gradientUnits=\"userSpaceOnUse\" x1=\"278.4418\" y1=\"680.1855\" x2=\"298.5859\" y2=\"680.1855\" gradientTransform=\"matrix(1.8 0 0 -1.8 -473.8963 1269.0127)\">\n\t\t<stop  offset=\"0\" style=\"stop-color:#000000\"/>\n\t\t<stop  offset=\"1\" style=\"stop-color:#6D5656\"/>\n\t</linearGradient>\n\t<path id=\"path3057-6\" class=\"st1\" d=\"M27.3,30.2c-0.8,10.6,11.9,27.6,24.5,29c4.9,0.5,12.1-4.1,11.7-9\n\t\tC62.5,36.4,41.3,35.7,27.3,30.2L27.3,30.2z\"/>\n\t\n\t\t<linearGradient id=\"path3055_1_\" gradientUnits=\"userSpaceOnUse\" x1=\"309.1693\" y1=\"672.5473\" x2=\"357.1335\" y2=\"703.683\" gradientTransform=\"matrix(1.7978 -8.922389e-02 -8.922389e-02 -1.7978 -465.905 1312.9073)\">\n\t\t<stop  offset=\"0\" style=\"stop-color:#000000\"/>\n\t\t<stop  offset=\"1\" style=\"stop-color:#6D5656\"/>\n\t</linearGradient>\n\t<path id=\"path3055\" class=\"st2\" d=\"M5,69.5c13.8,15.3,38.6,22.3,56.6,14.8c15-6.2,24.8-26.2,24.8-42c0-10.9-10.9-23.2-27-18.1\n\t\tc-7.2,2.3-12.7,9.5-17.4,16.1C31.6,54.1,22.4,63.5,5,69.5L5,69.5z\"/>\n\t\n\t\t<linearGradient id=\"path3057_1_\" gradientUnits=\"userSpaceOnUse\" x1=\"276.4759\" y1=\"675.3591\" x2=\"292.955\" y2=\"681.7938\" gradientTransform=\"matrix(1.8 0 0 -1.8 -473.8963 1269.0127)\">\n\t\t<stop  offset=\"0\" style=\"stop-color:#000000\"/>\n\t\t<stop  offset=\"1\" style=\"stop-color:#6D5656\"/>\n\t</linearGradient>\n\t<path id=\"path3057\" class=\"st3\" d=\"M15.4,38.5c0.9,10.6,16.2,25.4,28.8,24.7c4.9-0.3,11.3-6,10.1-10.8C51.1,39,30,41.7,15.4,38.5\n\t\tL15.4,38.5z\"/>\n\t<path id=\"path3038\" class=\"st4\" d=\"M50.3,30.1c4.4,0.4,12.1,1.8,18.2,2.2c5,0.3,10.9,0.2,15,0.1c3,5.1,3.4,9,2.5,15.4\n\t\tc-8.8,1.5-15.4,0.3-22.6-2c-6.5-2.1-13-5.2-17.7-10.5C47.8,32.3,48.5,31.7,50.3,30.1L50.3,30.1z\"/>\n\t<g id=\"g3044\" transform=\"matrix(0.86579468,0.3649666,-0.26391158,0.69231919,85.48741,-162.41002)\">\n\t\t<g id=\"g3016\" transform=\"matrix(2,0,0,2.2452831,-561.08547,-140.09006)\">\n\t\t\t<g id=\"g3024\">\n\t\t\t\t<path id=\"path3012\" class=\"st5\" d=\"M318.1,176.7c0,1.5-1.3,2.6-3,2.6c-1.7,0-3-1.2-3-2.6s1.3-2.6,3-2.6\n\t\t\t\t\tC316.7,174,318.1,175.2,318.1,176.7z\"/>\n\t\t\t\t<path id=\"path3797\" class=\"st0\" d=\"M317.9,176.6c0,1.1-0.9,2-2.1,2s-2.1-0.9-2.1-2s0.9-2,2.1-2\n\t\t\t\t\tC316.9,174.6,317.9,175.5,317.9,176.6z\"/>\n\t\t\t\t<path id=\"path3801\" class=\"st5\" d=\"M317,175.5c0,0.4-0.3,0.7-0.7,0.7s-0.7-0.3-0.7-0.7s0.3-0.7,0.7-0.7S317,175.2,317,175.5z\"/>\n\t\t\t</g>\n\t\t</g>\n\t</g>\n\t<path id=\"path3043\" class=\"st0\" d=\"M82.4,39.4c-1.1-0.7-2-1.6-3.1-2.3c-1.1-0.7-2.1-1.4-3.3-1.9c-0.5-0.2-1-0.4-1.6-0.5\n\t\tc-0.4,0.1,0.1-0.2,0.1-0.3c0.4-0.4,0.7-0.8,1.1-1.2c0.5,0.1,0.9,0.3,1.3,0.4c1.2,0.5,2.3,1.2,3.4,2c1.1,0.7,2.1,1.6,3.2,2.3\n\t\tc0.3,0.1,0.3,0.3,0.1,0.4C83.3,38.6,82.8,39,82.4,39.4L82.4,39.4z\"/>\n\t<path id=\"path3095\" class=\"st4\" d=\"M51.2,36c-2.1-0.1-4.6,0.2-6.2-1.8c-1.4-1.6-2.6-3.5-3.3-5.6c-0.1-1.5-0.1-3.4-1.5-4.1\n\t\tc-1.6-1-3.5-0.9-5.3-1.2c-3.3-0.2-6.5,1.2-9.6,2.4c-1.5,0.6-3.3,0.5-4.4-1c-0.8-1-1.4-2.2-1.9-3.4c-0.8-0.8-0.8-2,0.2-2.3\n\t\tc0.6-0.4,1.3-0.9,1.9-1.3c1,2.2,1.8,4.9,3.9,5.9c2.2,0.5,4.2-0.9,6.2-1.5c2.9-1.1,6-1.3,8.9-0.7c1.7,0.2,3.8,0.9,4.3,3.1\n\t\tc0.2,1.9,0.5,3.8,1.6,5.2c1.1,1.9,2.7,3.8,4.8,3.9c0.7,0.3,3-0.3,2.7,0.4C52.7,34.6,51.9,35.3,51.2,36L51.2,36z\"/>\n\t<path id=\"path3097\" class=\"st4\" d=\"M49.8,35c-1.5-1-3.4-1.9-4.1-3.7c-0.4-1.2-0.9-2.5-1.1-3.8c-0.2-1.7,0-3.5-0.1-5.3\n\t\tc0.3-1.1-0.4-2.1-1.6-2.4c-1.5-0.4-3-0.4-4.5-0.6c-1.4-0.1-3,0.2-4.1-0.8c-0.8-1-1.2-2.3-1.6-3.5c-0.1-0.6,0.7-0.7,1.1-1\n\t\tc0.7-0.4,1.3-0.8,2-1.3c0.1,1.2,0.7,2.3,1.1,3.3c0.6,1.1,2,1.2,3.2,1.2c1.8,0.1,3.6,0.1,5.4,0.5c1.1,0.3,2.4,1,2.3,2.3\n\t\tc0.1,2.7-0.4,5.4,0.6,8c0.4,1.2,0.8,2.4,1.8,3.2c0.8,0.7,1.7,1.2,2.6,1.7c-0.7,0.6-1.6,1.1-2.4,1.6C50.1,34.7,49.9,34.8,49.8,35\n\t\tL49.8,35z\"/>\n</g>\n</svg>",
    "palette": [
      "#6D5656",
      "#1A1A1A",
      "#D40000"
    ]
  },
  {
    "id": "mysql",
    "slug": "mysql",
    "name": "MySQL",
    "enName": "MySQL",
    "svgFile": "mysql.svg",
    "category": "cloud",
    "categoryName": "云原生与基础设施",
    "brandColor": "#4479A1",
    "description": "MySQL（MySQL）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "MySQL",
      "MySQL",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "云原生与基础设施",
      "mysql"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#00758F;}\n</style>\n<g id=\"mysql\">\n\t<path class=\"st0\" d=\"M87.9,74.2c-4.9-0.1-8.7,0.4-11.9,1.7c-0.9,0.4-2.4,0.4-2.5,1.5c0.5,0.5,0.6,1.3,1,2c0.7,1.2,2,2.9,3.2,3.7\n\t\tc1.3,1,2.6,2,3.9,2.8c2.4,1.5,5.1,2.3,7.4,3.8c1.4,0.9,2.7,2,4,2.9c0.7,0.5,1.1,1.3,2,1.6v-0.2c-0.4-0.6-0.6-1.3-1-2\n\t\tc-0.6-0.6-1.2-1.2-1.8-1.8c-1.8-2.4-4-4.5-6.4-6.2c-2-1.4-6.2-3.2-7-5.5c0,0-0.1-0.1-0.1-0.1c1.3-0.1,2.9-0.6,4.2-1\n\t\tc2.1-0.6,4-0.4,6.1-1c1-0.2,2-0.6,2.9-0.9v-0.6c-1.1-1.1-1.9-2.6-3.1-3.6c-3.1-2.7-6.6-5.3-10.1-7.5c-1.9-1.2-4.3-2-6.4-3.1\n\t\tc-0.7-0.4-2-0.6-2.4-1.2c-1.1-1.3-1.7-3.1-2.5-4.7c-1.8-3.4-3.5-7.1-5-10.7c-1.1-2.4-1.8-4.8-3.1-7c-6.3-10.4-13.2-16.8-23.7-23\n\t\tc-2.3-1.3-5-1.8-7.8-2.5c-1.5-0.1-3.1-0.2-4.6-0.2c-1-0.4-2-1.6-2.8-2.2C17,7.3,8,2.5,5.4,8.9c-1.7,4,2.4,7.9,3.9,9.9\n\t\tc1,1.4,2.4,3,3.1,4.6c0.4,1,0.6,2.2,1,3.3c1,2.7,1.9,5.7,3.2,8.2c0.7,1.3,1.4,2.6,2.3,3.8c0.5,0.7,1.3,1,1.5,2.1\n\t\tc-0.9,1.2-0.9,3.1-1.4,4.6c-2.2,6.9-1.3,15.5,1.8,20.6c1,1.5,3.3,4.9,6.4,3.6c2.8-1.1,2.1-4.6,2.9-7.7c0.2-0.7,0.1-1.2,0.4-1.7v0.1\n\t\tc0.9,1.7,1.7,3.4,2.5,5.1c1.9,3,5.2,6.1,8,8.2c1.5,1.1,2.6,3,4.5,3.7v-0.2h-0.1c-0.4-0.6-0.9-0.8-1.4-1.2c-1.1-1.1-2.3-2.5-3.2-3.7\n\t\tc-2.6-3.4-4.8-7.2-6.9-11.2c-1-1.9-1.8-4-2.6-5.9c-0.4-0.7-0.4-1.8-1-2.2c-0.9,1.3-2.3,2.5-2.9,4.2c-1.2,2.6-1.3,5.9-1.7,9.3\n\t\tc-0.2,0.1-0.1,0-0.2,0.1c-2-0.5-2.6-2.5-3.4-4.2C20.1,58,19.8,51,21.4,45.9c0.4-1.3,2.3-5.3,1.5-6.6c-0.4-1.2-1.6-1.8-2.3-2.8\n\t\tc-0.8-1.2-1.7-2.6-2.2-3.9c-1.5-3.4-2.2-7.2-3.8-10.7c-0.7-1.6-2-3.3-3.1-4.7c-1.2-1.7-2.4-2.8-3.4-4.8C8,11.8,7.5,10.7,8,10\n\t\tc0.1-0.5,0.4-0.7,0.9-0.8c0.8-0.7,3.1,0.2,3.9,0.6c2.3,0.9,4.2,1.8,6.1,3.1c0.9,0.6,1.8,1.8,2.9,2.1H23c2,0.4,4.2,0.1,6,0.7\n\t\tc3.2,1,6.2,2.6,8.8,4.2c8,5.1,14.6,12.3,19.1,21c0.7,1.4,1,2.7,1.7,4.2c1.3,3,2.9,6.1,4.2,9c1.3,2.9,2.5,5.8,4.3,8.2\n\t\tc0.9,1.3,4.6,2,6.2,2.6c1.2,0.6,3.1,1,4.2,1.7c2.1,1.3,4.2,2.8,6.1,4.2C84.7,71.5,87.7,73,87.9,74.2\"/>\n\t<path class=\"st0\" d=\"M25.5,20.9c-1,0-1.8,0.1-2.5,0.3v0.1h0.1c0.5,1,1.4,1.7,2,2.5c0.5,1,0.9,2,1.4,2.9c0.1-0.1,0.1-0.1,0.1-0.1\n\t\tc0.9-0.6,1.3-1.6,1.3-3.1c-0.4-0.4-0.4-0.9-0.7-1.3C26.7,21.7,26,21.4,25.5,20.9\"/>\n</g>\n</svg>",
    "palette": [
      "#4479A1",
      "#00758F"
    ]
  },
  {
    "id": "nacos",
    "slug": "nacos",
    "name": "Nacos",
    "enName": "Nacos",
    "svgFile": "nacos.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#4190FF",
    "description": "Nacos（Nacos）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Nacos",
      "Nacos",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "nacos"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .e {\n        fill: url(#c);\n      }\n\n      .e, .f {\n        stroke-width: 0px;\n      }\n\n      .f {\n        fill: url(#b);\n      }\n    </style>\n    <linearGradient id=\"b\" data-name=\"2\" x1=\"13.05\" y1=\"720\" x2=\"86.05\" y2=\"720\" gradientTransform=\"translate(0 770) scale(1 -1)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\"0\" stop-color=\"#4190ff\"/>\n      <stop offset=\"1\" stop-color=\"#1be1f6\"/>\n    </linearGradient>\n    <linearGradient id=\"c\" data-name=\"2\" x1=\"13.05\" y1=\"720\" x2=\"86.05\" y2=\"720\" xlink:href=\"#b\"/>\n  </defs>\n  <path class=\"f\" d=\"M26.09,71.09c-11.63,0-21.09-9.46-21.09-21.09s9.46-21.09,21.09-21.09c5.55-.01,10.89,2.18,14.82,6.09l.02.02,5.69,5.69-5.89,5.89-5.68-5.68c-5.01-4.95-13.09-4.89-18.03.12-4.95,5.01-4.89,13.09.12,18.03,4.99,4.92,13.02,4.9,17.97-.06l5.83-5.83,5.89,5.89-5.83,5.83c-3.95,3.97-9.32,6.19-14.91,6.18Z\"/>\n  <path class=\"e\" d=\"M73.91,71.09c-5.54.01-10.87-2.17-14.81-6.07l-.04-.04-14.83-15.04,14.76-14.85c3.95-3.97,9.31-6.19,14.91-6.18,11.63,0,21.09,9.46,21.09,21.09s-9.46,21.09-21.09,21.09ZM64.98,59.1c5.03,4.93,13.1,4.86,18.03-.17,4.93-5.03,4.86-13.1-.17-18.03-4.99-4.9-13-4.86-17.95.08l-8.93,8.98,9.01,9.14Z\"/>\n</svg>",
    "palette": [
      "#4190FF",
      "#1BE1F6"
    ]
  },
  {
    "id": "nezhamonitoring",
    "slug": "nezhamonitoring",
    "name": "哪吒监控",
    "enName": "Nezhamonitoring",
    "svgFile": "nezhamonitoring.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#0338D6",
    "description": "哪吒监控（Nezhamonitoring）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "哪吒监控",
      "Nezhamonitoring",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "nezhamonitoring"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #0338d6;\n      }\n\n      .cls-1, .cls-2 {\n        fill-rule: evenodd;\n      }\n\n      .cls-2 {\n        fill: #0a94f2;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-2\" d=\"M12.71,5v32.74l23.08,14.38,54.75-33.31-3.88-.29V5H12.71Z\"/>\n  <path class=\"cls-1\" d=\"M37.81,70.04l-25.1-15.83v22.55l36.84,18.24,36.84-18.24v-40.85l8.91-14.5-57.48,48.62Z\"/>\n</svg>",
    "palette": [
      "#0338D6",
      "#0A94F2"
    ]
  },
  {
    "id": "npm",
    "slug": "npm",
    "name": "npm",
    "enName": "npm",
    "svgFile": "npm.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#CB3837",
    "description": "npm（npm）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "npm",
      "npm",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "npm"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#CB3837;}\n</style>\n<g id=\"npm\">\n\t<g>\n\t\t<rect x=\"45.1\" y=\"42.5\" class=\"st0\" width=\"4.9\" height=\"9.9\"/>\n\t\t<path class=\"st0\" d=\"M5,32.5v30.1h25v5h20v-5h45V32.5H5z M30,57.5h-5V42.5h-5v14.9H10v-20h9.9H30V57.5z M55,57.5h-9.9v5H35.1v-25\n\t\t\th20V57.5z M90.1,57.5h-5V42.5h-5v14.9h-5V42.5h-5v14.9h-9.9v-20H70h20.2V57.5z\"/>\n\t</g>\n</g>\n</svg>",
    "palette": [
      "#CB3837"
    ]
  },
  {
    "id": "opencompass",
    "slug": "opencompass",
    "name": "OpenCompass 司南",
    "enName": "Opencompass",
    "svgFile": "opencompass.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#1B3882",
    "description": "OpenCompass 司南（Opencompass）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "OpenCompass 司南",
      "Opencompass",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "opencompass"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #1b3882;\n      }\n\n      .cls-1, .cls-2, .cls-3, .cls-4 {\n        stroke-width: 0px;\n      }\n\n      .cls-2 {\n        fill: none;\n      }\n\n      .cls-3 {\n        fill: #36569b;\n      }\n\n      .cls-5 {\n        clip-path: url(#clippath);\n      }\n\n      .cls-4 {\n        fill: #5878b4;\n      }\n    </style>\n    <clipPath id=\"clippath\">\n      <rect class=\"cls-2\" x=\"5\" y=\"5\" width=\"90\" height=\"90\"/>\n    </clipPath>\n  </defs>\n  <g class=\"cls-5\">\n    <g id=\"a\" data-name=\"a\">\n      <g id=\"Group\">\n        <path id=\"Vector_2\" data-name=\"Vector 2\" class=\"cls-3\" d=\"M85.61,38.31l-3.64,4.71,6.79,11.58-3.15-16.29Z\"/>\n        <path id=\"Vector_4\" data-name=\"Vector 4\" class=\"cls-3\" d=\"M63.23,11l6.78,11.59,3.63-4.73-10.41-6.86Z\"/>\n        <path id=\"Vector_6\" data-name=\"Vector 6\" class=\"cls-3\" d=\"M56.81,19.32l3.15,16.29,3.64-4.71-6.79-11.58Z\"/>\n        <path id=\"Vector_8\" data-name=\"Vector 8\" class=\"cls-3\" d=\"M75.55,51.32l-3.63,4.74,10.41,6.86-6.78-11.59Z\"/>\n        <path class=\"cls-3\" d=\"M89.9,60.84l-9.08-15.49h0s-1.33-6.85-1.33-6.85l4.91-6.41-1.57-8.09-5.16-3.39-4.9,6.4-4.23-2.78-9.28-15.84-5.16-3.39,1.57,8.09,9.21,15.71h0s1.27,6.55,1.27,6.55h0s-4.97,6.5-4.97,6.5l1.57,8.08,5.16,3.39,4.87-6.36,4.33,2.84,9.22,15.73,5.16,3.39-1.57-8.08ZM73.72,41.6c-1.61-1.06-3.32-3.97-3.81-6.49-.49-2.53.42-3.71,2.03-2.65,1.61,1.06,3.32,3.97,3.81,6.49.49,2.53-.42,3.71-2.03,2.65Z\"/>\n      </g>\n      <g id=\"Group_2\" data-name=\"Group 2\">\n        <path id=\"Vector_11\" data-name=\"Vector 11\" class=\"cls-4\" d=\"M30.39,69.31l13.17-.41,2.76-7.27-15.93,7.68Z\"/>\n        <path id=\"Vector_13\" data-name=\"Vector 13\" class=\"cls-4\" d=\"M35.86,88.99l2.79-7.28-13.18.43,10.39,6.85Z\"/>\n        <path id=\"Vector_15\" data-name=\"Vector 15\" class=\"cls-4\" d=\"M59.1,88.26l15.93-7.69-13.17.41-2.76,7.28Z\"/>\n        <path id=\"Vector_17\" data-name=\"Vector 17\" class=\"cls-4\" d=\"M66.77,68.17l13.18-.43-10.39-6.85-2.79,7.28Z\"/>\n        <path class=\"cls-4\" d=\"M89.02,73.81l-5.16-3.39-17.69.58-4.33-2.84h0s3.75-9.88,3.75-9.88l-5.16-3.39-7.9,3.82-3.69,9.74-6.69,3.23h0s-17.84.58-17.84.58l-7.9,3.82,5.16,3.39,17.82-.58,4.23,2.78h0s-3.77,9.95-3.77,9.95l5.16,3.39,7.9-3.82,3.74-9.87,6.4-3.09h.01s18.07-.59,18.07-.59l7.9-3.82ZM55.62,76.82c-2.47,1.19-5.77,1.3-7.39.24-1.61-1.06-.92-2.89,1.55-4.08,2.47-1.19,5.77-1.3,7.39-.24,1.61,1.06.92,2.89-1.55,4.08Z\"/>\n      </g>\n      <g id=\"Group_3\" data-name=\"Group 3\">\n        <path id=\"Vector_20\" data-name=\"Vector 20\" class=\"cls-1\" d=\"M18.99,19.73l9.54,4.34,6.38-12.02-15.92,7.67Z\"/>\n        <path id=\"Vector_22\" data-name=\"Vector 22\" class=\"cls-1\" d=\"M10.83,57.24l6.41-12.01-9.55-4.32,3.15,16.32Z\"/>\n        <path id=\"Vector_24\" data-name=\"Vector 24\" class=\"cls-1\" d=\"M27.66,64.9l15.92-7.67-9.54-4.34-6.39,12.02Z\"/>\n        <path id=\"Vector_26\" data-name=\"Vector 26\" class=\"cls-1\" d=\"M45.33,31.72l9.55,4.32-3.14-16.32-6.41,12.01Z\"/>\n        <path class=\"cls-1\" d=\"M56,42.37l-12.82-5.79h0s-1.32-6.79-1.32-6.79l8.67-16.32-1.57-8.09-7.9,3.82-8.54,16.08h0s-6.69,3.23-6.69,3.23h0s-12.93-5.84-12.93-5.84l-7.9,3.82,1.57,8.09,12.92,5.83,1.29,6.63h0s-8.73,16.44-8.73,16.44l1.57,8.09,7.9-3.82,8.66-16.31,6.4-3.09,13.1,5.92,7.9-3.82-1.57-8.09ZM32.19,42.96c-2.47,1.19-4.86.11-5.36-2.42-.49-2.53,1.11-5.54,3.58-6.74,2.47-1.19,4.86-.11,5.36,2.42.49,2.53-1.11,5.54-3.58,6.74Z\"/>\n      </g>\n    </g>\n  </g>\n</svg>",
    "palette": [
      "#1B3882",
      "#36569B",
      "#5878B4"
    ]
  },
  {
    "id": "operatorframework",
    "slug": "operatorframework",
    "name": "Operator Framework",
    "enName": "Operator Framework",
    "svgFile": "operatorframework.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#CC0000",
    "description": "Operator Framework（Operator Framework）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Operator Framework",
      "Operator Framework",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "operatorframework"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#CC0000;}\n</style>\n<g id=\"operatorframework\">\n\t<path class=\"st0\" d=\"M94.4,42.8c-4-24.5-27.1-41.2-51.6-37.2C18.3,9.6,1.6,32.7,5.6,57.2c4,24.5,27.1,41.2,51.6,37.2\n\t\tC81.7,90.4,98.4,67.3,94.4,42.8z M44.4,86.7l7.7-29.9l-26.6,0.1l34.9-43.8L48.8,44.1h27.7L44.4,86.7z\"/>\n</g>\n</svg>",
    "palette": [
      "#CC0000"
    ]
  },
  {
    "id": "php",
    "slug": "php",
    "name": "PHP",
    "enName": "PHP",
    "svgFile": "php.svg",
    "category": "dev",
    "categoryName": "编程语言与开发",
    "brandColor": "#8892BF",
    "description": "PHP（PHP）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "PHP",
      "PHP",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "编程语言与开发",
      "php"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#8892BF;}\n</style>\n<g id=\"php\">\n\t<path class=\"st0\" d=\"M12.1,36.9h13.3c3.9,0,6.8,1.2,8.5,3.4c1.8,2.2,2.3,5.3,1.7,9.1c-0.2,1.8-0.7,3.5-1.5,5.2\n\t\tc-0.8,1.7-1.8,3.2-3.2,4.6c-1.7,1.7-3.4,2.8-5.3,3.3c-1.9,0.5-3.9,0.7-5.9,0.7h-6l-1.9,9.5H5L12.1,36.9L12.1,36.9 M17.9,42.6\n\t\tl-3,14.9c0.2,0,0.4,0,0.6,0c0.2,0,0.5,0,0.7,0c3.2,0,5.8-0.3,8-0.9c2.1-0.7,3.6-3.1,4.3-7.3c0.6-3.5,0-5.5-1.8-6\n\t\tc-1.8-0.5-4-0.8-6.6-0.7c-0.4,0-0.8,0-1.1,0C18.6,42.6,18.3,42.6,17.9,42.6L17.9,42.6\"/>\n\t<path class=\"st0\" d=\"M43.6,27.4h6.9l-1.9,9.5h6.2c3.4,0.1,5.9,0.8,7.6,2.1c1.7,1.3,2.2,3.9,1.5,7.6l-3.3,16.6h-7l3.2-15.8\n\t\tc0.3-1.7,0.2-2.8-0.3-3.5c-0.5-0.7-1.7-1-3.4-1l-5.5,0l-4.1,20.5h-6.9L43.6,27.4L43.6,27.4\"/>\n\t<path class=\"st0\" d=\"M71.2,36.9h13.3c3.9,0,6.8,1.2,8.5,3.4c1.8,2.2,2.3,5.3,1.7,9.1c-0.2,1.8-0.7,3.5-1.5,5.2\n\t\tc-0.8,1.7-1.8,3.2-3.2,4.6c-1.7,1.7-3.4,2.8-5.3,3.3c-1.9,0.5-3.9,0.7-5.9,0.7h-6L71,72.6H64L71.2,36.9L71.2,36.9 M77,42.6l-3,14.9\n\t\tc0.2,0,0.4,0,0.6,0c0.2,0,0.5,0,0.7,0c3.2,0,5.8-0.3,8-0.9c2.1-0.7,3.6-3.1,4.3-7.3c0.6-3.5,0-5.5-1.8-6c-1.8-0.5-4-0.8-6.6-0.7\n\t\tc-0.4,0-0.8,0-1.1,0C77.7,42.6,77.3,42.6,77,42.6L77,42.6\"/>\n</g>\n</svg>",
    "palette": [
      "#8892BF"
    ]
  },
  {
    "id": "pinterst",
    "slug": "pinterst",
    "name": "Pinterst",
    "enName": "Pinterst",
    "svgFile": "pinterst.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#CA2127",
    "description": "Pinterst（Pinterst）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Pinterst",
      "Pinterst",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "pinterst"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#CA2127;}\n</style>\n<g id=\"pinterst\">\n\t<path class=\"st0\" d=\"M50,5C25.2,5,5,25.2,5,50c0,18.8,11.5,34.9,27.9,41.7C31,77,36.4,65.8,38.9,54c-4.4-7,0.5-21.2,9.8-17.7\n\t\tc11.3,4.3-9.8,26.1,4.4,28.8C67.9,68,74,40.6,64.8,31.7C51.4,18.8,26,31.4,29.2,49.8c0.4,2.3,4.1,5.9,4.1,5.9s-0.2,2.2-1.2,6.2\n\t\tc-8.5-1.8-12.1-8.2-11.8-16.7c0.5-14,13.1-23.7,25.8-25.1h0c16-1.7,31.1,5.6,33.2,20c2.3,16.2-7.2,33.8-24.4,32.5\n\t\tc-4.6-0.3-6.6-2.5-10.2-4.6c-1.9,9.7-4.3,18.9-11,24.1c5,1.9,10.5,3,16.2,3c24.8,0,45-20.2,45-45S74.8,5,50,5z\"/>\n</g>\n</svg>",
    "palette": [
      "#CA2127"
    ]
  },
  {
    "id": "pypi",
    "slug": "pypi",
    "name": "PyPI",
    "enName": "PyPI",
    "svgFile": "pypi.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#3775A9",
    "description": "PyPI（PyPI）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "PyPI",
      "PyPI",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "pypi"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#E9E9FF;stroke:#CCCCCC;stroke-width:0.214;stroke-linejoin:bevel;}\n\t.st1{fill:#353564;stroke:#CCCCCC;stroke-width:0.214;stroke-linejoin:bevel;}\n\t.st2{fill:#AFAFDE;stroke:#CCCCCC;stroke-width:0.214;stroke-linejoin:bevel;}\n\t.st3{fill:#F7F7F4;stroke:#CCCCCC;stroke-width:0.214;stroke-linejoin:bevel;}\n\t.st4{fill:#FFFFFF;stroke:#CCCCCC;stroke-width:0.214;stroke-linejoin:bevel;}\n\t.st5{fill:#EFEEEA;stroke:#CCCCCC;stroke-width:0.214;stroke-linejoin:bevel;}\n\t.st6{fill:#E9E9FF;stroke:#CCCCCC;stroke-width:0.2138;stroke-linejoin:bevel;stroke-miterlimit:2.6071;}\n\t.st7{fill:#353564;stroke:#CCCCCC;stroke-width:0.2138;stroke-linejoin:bevel;stroke-miterlimit:2.6071;}\n\t.st8{fill:#AFAFDE;stroke:#CCCCCC;stroke-width:0.2138;stroke-linejoin:bevel;stroke-miterlimit:2.6071;}\n\t.st9{fill:#F7F7F4;stroke:#CCCCCC;stroke-width:0.2138;stroke-linejoin:bevel;stroke-miterlimit:2.6071;}\n\t.st10{fill:#FFD242;stroke:#CCCCCC;stroke-width:0.2138;stroke-linejoin:bevel;stroke-miterlimit:2.6071;}\n\t.st11{fill:#EFEEEA;stroke:#CCCCCC;stroke-width:0.2138;stroke-linejoin:bevel;stroke-miterlimit:2.6071;}\n\t.st12{fill:#FFFFFF;}\n\t.st13{fill:#FFD242;stroke:#CCCCCC;stroke-width:0.214;stroke-linejoin:bevel;}\n\t.st14{fill:#FFC91D;stroke:#CCCCCC;stroke-width:0.214;stroke-linejoin:bevel;}\n\t.st15{fill:#3775A9;stroke:#CCCCCC;stroke-width:0.214;stroke-linejoin:bevel;}\n\t.st16{fill:#2F6491;stroke:#CCCCCC;stroke-width:0.214;stroke-linejoin:bevel;}\n\t.st17{fill:#2F6491;stroke:#CCCCCC;stroke-width:0.2138;stroke-linejoin:bevel;stroke-miterlimit:2.6071;}\n\t.st18{fill:#3775A9;stroke:#CCCCCC;stroke-width:0.2138;stroke-linejoin:bevel;stroke-miterlimit:2.6071;}\n</style>\n<g id=\"pypi\">\n\t<g>\n\t\t<path class=\"st0\" d=\"M30.8,36l12.8,4.7v15l-12.8-4.7V36z\"/>\n\t\t<path class=\"st1\" d=\"M17.8,40.8v15l13-4.7V36L17.8,40.8z\"/>\n\t\t<path class=\"st2\" d=\"M17.8,55.8l12.8,4.7l13-4.7l-12.8-4.7L17.8,55.8z\"/>\n\t\t<path class=\"st3\" d=\"M17.8,40.8l12.8,4.7l13-4.7L30.8,36L17.8,40.8z\"/>\n\t\t<path class=\"st4\" d=\"M30.6,45.4v15l13-4.7v-15L30.6,45.4z\"/>\n\t\t<path class=\"st5\" d=\"M17.8,40.8l12.8,4.7v15l-12.8-4.7V40.8z\"/>\n\t\t<path class=\"st0\" d=\"M43.7,25.5l12.8,4.7v15l-12.8-4.7L43.7,25.5z\"/>\n\t\t<path class=\"st1\" d=\"M30.7,30.3v15l13-4.7v-15L30.7,30.3z\"/>\n\t\t<path class=\"st2\" d=\"M30.7,45.3l12.8,4.7l13-4.7l-12.8-4.7L30.7,45.3z\"/>\n\t\t<path class=\"st3\" d=\"M30.7,30.3l12.8,4.7l13-4.7l-12.8-4.7L30.7,30.3z\"/>\n\t\t<path class=\"st4\" d=\"M43.5,34.9v15l13-4.7v-15L43.5,34.9z\"/>\n\t\t<path class=\"st5\" d=\"M30.7,30.3l12.8,4.7v15l-12.8-4.7V30.3z\"/>\n\t\t<path class=\"st0\" d=\"M18,55.9l12.8,4.7v15L18,70.9V55.9z\"/>\n\t\t<path class=\"st1\" d=\"M5,60.6v15l13-4.7v-15L5,60.6z\"/>\n\t\t<path class=\"st2\" d=\"M5,75.7l12.8,4.7l13-4.7L18,70.9L5,75.7z\"/>\n\t\t<path class=\"st3\" d=\"M5,60.6l12.8,4.7l13-4.7L18,55.9L5,60.6z\"/>\n\t\t<path class=\"st4\" d=\"M17.8,65.3v15l13-4.7v-15L17.8,65.3z\"/>\n\t\t<path class=\"st5\" d=\"M5,60.6l12.8,4.7v15L5,75.7V60.6z\"/>\n\t</g>\n\t<g>\n\t\t<path class=\"st0\" d=\"M30.8,60.6l12.8,4.7v15l-12.8-4.7V60.6z\"/>\n\t\t<path class=\"st1\" d=\"M17.8,65.3v15l13-4.7v-15L17.8,65.3z\"/>\n\t\t<path class=\"st2\" d=\"M17.8,80.3L30.6,85l13-4.7l-12.8-4.7L17.8,80.3z\"/>\n\t\t<path class=\"st3\" d=\"M17.8,65.3l12.8,4.7l13-4.7l-12.8-4.7L17.8,65.3z\"/>\n\t\t<path class=\"st4\" d=\"M30.6,69.9v15l13-4.7v-15L30.6,69.9z\"/>\n\t\t<path class=\"st5\" d=\"M17.8,65.3l12.8,4.7v15l-12.8-4.7V65.3z\"/>\n\t</g>\n\t<g>\n\t\t<path class=\"st0\" d=\"M30.8,45.4L43.6,50v15l-12.8-4.7V45.4z\"/>\n\t\t<path class=\"st1\" d=\"M17.8,50.1v15l13-4.7v-15L17.8,50.1z\"/>\n\t\t<path class=\"st2\" d=\"M17.8,65.1l12.8,4.7l13-4.7l-12.8-4.7L17.8,65.1z\"/>\n\t\t<path class=\"st3\" d=\"M17.8,50.1l12.8,4.7l13-4.7l-12.8-4.7L17.8,50.1z\"/>\n\t\t<path class=\"st4\" d=\"M30.6,54.8v15l13-4.7V50L30.6,54.8z\"/>\n\t\t<path class=\"st5\" d=\"M17.8,50.1l12.8,4.7v15l-12.8-4.7V50.1z\"/>\n\t</g>\n\t<g>\n\t\t<path class=\"st0\" d=\"M82.2,51.2L95,55.9v15l-12.8-4.7L82.2,51.2z\"/>\n\t\t<path class=\"st1\" d=\"M69.2,55.9v15l13-4.7v-15L69.2,55.9z\"/>\n\t\t<path class=\"st2\" d=\"M69.2,71L82,75.6l13-4.7l-12.8-4.7L69.2,71z\"/>\n\t\t<path class=\"st3\" d=\"M69.2,55.9L82,60.6l13-4.7l-12.8-4.7L69.2,55.9z\"/>\n\t\t<path class=\"st4\" d=\"M82,60.6v15l13-4.7v-15L82,60.6z\"/>\n\t\t<path class=\"st5\" d=\"M69.2,55.9L82,60.6v15L69.2,71V55.9z\"/>\n\t</g>\n\t<g transform=\"translate(-1683.66 -513.275) scale(.65177)\">\n\t\t<g>\n\t\t\t<path class=\"st6\" d=\"M2689.6,873.3l19.6,7.1v23.1l-19.6-7.1V873.3z\"/>\n\t\t\t<path class=\"st7\" d=\"M2669.7,880.5v23.1l19.9-7.2v-23.1L2669.7,880.5z\"/>\n\t\t\t<path class=\"st8\" d=\"M2669.7,903.6l19.6,7.1l19.9-7.2l-19.6-7.1L2669.7,903.6z\"/>\n\t\t\t<path class=\"st9\" d=\"M2669.7,880.5l19.6,7.1l19.9-7.2l-19.6-7.1L2669.7,880.5z\"/>\n\t\t\t<path class=\"st10\" d=\"M2689.3,887.7v23.1l19.9-7.2v-23.1L2689.3,887.7z\"/>\n\t\t\t<path class=\"st11\" d=\"M2669.7,880.5l19.6,7.1v23.1l-19.6-7.1V880.5z\"/>\n\t\t</g>\n\t\t\n\t\t\t<ellipse transform=\"matrix(0.5736 -0.8191 0.8191 0.5736 419.2485 2594.7034)\" class=\"st12\" cx=\"2701.8\" cy=\"894.7\" rx=\"3.1\" ry=\"2.2\"/>\n\t</g>\n\t<g>\n\t\t<path class=\"st0\" d=\"M56.5,60.6l12.8,4.7v15l-12.8-4.7V60.6z\"/>\n\t\t<path class=\"st1\" d=\"M43.5,65.3v15l13-4.7v-15L43.5,65.3z\"/>\n\t\t<path class=\"st2\" d=\"M43.5,80.3L56.3,85l13-4.7l-12.8-4.7L43.5,80.3z\"/>\n\t\t<path class=\"st3\" d=\"M43.5,65.3l12.8,4.7l13-4.7l-12.8-4.7L43.5,65.3z\"/>\n\t\t<path class=\"st13\" d=\"M56.3,69.9v15l13-4.7v-15L56.3,69.9z\"/>\n\t\t<path class=\"st5\" d=\"M43.5,65.3l12.8,4.7v15l-12.8-4.7L43.5,65.3z\"/>\n\t</g>\n\t<g>\n\t\t<path class=\"st0\" d=\"M43.7,65.2l12.8,4.7v15l-12.8-4.7L43.7,65.2z\"/>\n\t\t<path class=\"st1\" d=\"M30.7,70v15l13-4.7v-15L30.7,70z\"/>\n\t\t<path class=\"st2\" d=\"M30.7,85l12.8,4.7l13-4.7l-12.8-4.7L30.7,85z\"/>\n\t\t<path class=\"st3\" d=\"M30.7,70l12.8,4.7l13-4.7l-12.8-4.7L30.7,70z\"/>\n\t\t<path class=\"st4\" d=\"M43.5,74.6v15l13-4.7v-15L43.5,74.6z\"/>\n\t\t<path class=\"st5\" d=\"M30.7,70l12.8,4.7v15L30.7,85V70z\"/>\n\t</g>\n\t<g>\n\t\t<path class=\"st0\" d=\"M82.2,36L95,40.7v15l-12.8-4.7L82.2,36z\"/>\n\t\t<path class=\"st1\" d=\"M69.2,40.8v15l13-4.7V36L69.2,40.8z\"/>\n\t\t<path class=\"st2\" d=\"M69.2,55.8L82,60.5l13-4.7l-12.8-4.7L69.2,55.8z\"/>\n\t\t<path class=\"st3\" d=\"M69.2,40.8L82,45.4l13-4.7L82.2,36L69.2,40.8z\"/>\n\t\t<path class=\"st13\" d=\"M82,45.4v15l13-4.7v-15L82,45.4z\"/>\n\t\t<path class=\"st5\" d=\"M69.2,40.8L82,45.4v15l-12.8-4.7V40.8z\"/>\n\t</g>\n\t<g>\n\t\t<path class=\"st0\" d=\"M82.2,20.9L95,25.5v15l-12.8-4.7L82.2,20.9z\"/>\n\t\t<path class=\"st1\" d=\"M69.2,25.6v15l13-4.7v-15L69.2,25.6z\"/>\n\t\t<path class=\"st2\" d=\"M69.2,40.6L82,45.3l13-4.7l-12.8-4.7L69.2,40.6z\"/>\n\t\t<path class=\"st14\" d=\"M69.2,25.6L82,30.2l13-4.7l-12.8-4.7L69.2,25.6z\"/>\n\t\t<path class=\"st13\" d=\"M82,30.2v15l13-4.7v-15L82,30.2z\"/>\n\t\t<path class=\"st5\" d=\"M69.2,25.6L82,30.2v15l-12.8-4.7V25.6z\"/>\n\t</g>\n\t<g>\n\t\t<path class=\"st0\" d=\"M69.4,40.7l12.8,4.7v15l-12.8-4.7V40.7z\"/>\n\t\t<path class=\"st1\" d=\"M56.4,45.4v15l13-4.7v-15L56.4,45.4z\"/>\n\t\t<path class=\"st2\" d=\"M56.4,60.5l12.8,4.7l13-4.7l-12.8-4.7L56.4,60.5z\"/>\n\t\t<path class=\"st3\" d=\"M56.4,45.4l12.8,4.7l13-4.7l-12.8-4.7L56.4,45.4z\"/>\n\t\t<path class=\"st13\" d=\"M69.2,50.1v15l13-4.7v-15L69.2,50.1z\"/>\n\t\t<path class=\"st5\" d=\"M56.4,45.4l12.8,4.7v15l-12.8-4.7L56.4,45.4z\"/>\n\t</g>\n\t<g>\n\t\t<path class=\"st0\" d=\"M69.4,25.5l12.8,4.7v15l-12.8-4.7V25.5z\"/>\n\t\t<path class=\"st1\" d=\"M56.4,30.3v15l13-4.7v-15L56.4,30.3z\"/>\n\t\t<path class=\"st2\" d=\"M56.4,45.3l12.8,4.7l13-4.7l-12.8-4.7L56.4,45.3z\"/>\n\t\t<path class=\"st3\" d=\"M56.4,30.3l12.8,4.7l13-4.7l-12.8-4.7L56.4,30.3z\"/>\n\t\t<path class=\"st15\" d=\"M69.2,34.9v15l13-4.7v-15L69.2,34.9z\"/>\n\t\t<path class=\"st5\" d=\"M56.4,30.3l12.8,4.7v15l-12.8-4.7L56.4,30.3z\"/>\n\t</g>\n\t<g>\n\t\t<path class=\"st0\" d=\"M69.4,10.4L82.2,15v15l-12.8-4.7V10.4z\"/>\n\t\t<path class=\"st1\" d=\"M56.4,15.1v15l13-4.7v-15L56.4,15.1z\"/>\n\t\t<path class=\"st2\" d=\"M56.4,30.1l12.8,4.7l13-4.7l-12.8-4.7L56.4,30.1z\"/>\n\t\t<path class=\"st16\" d=\"M56.4,15.1l12.8,4.7l13-4.7l-12.8-4.7L56.4,15.1z\"/>\n\t\t<path class=\"st15\" d=\"M69.2,19.7v15l13-4.7V15L69.2,19.7z\"/>\n\t\t<path class=\"st5\" d=\"M56.4,15.1l12.8,4.7v15l-12.8-4.7L56.4,15.1z\"/>\n\t</g>\n\t<g>\n\t\t<path class=\"st0\" d=\"M56.5,45.4L69.3,50v15l-12.8-4.7V45.4z\"/>\n\t\t<path class=\"st1\" d=\"M43.5,50.1v15l13-4.7v-15L43.5,50.1z\"/>\n\t\t<path class=\"st2\" d=\"M43.5,65.1l12.8,4.7l13-4.7l-12.8-4.7L43.5,65.1z\"/>\n\t\t<path class=\"st3\" d=\"M43.5,50.1l12.8,4.7l13-4.7l-12.8-4.7L43.5,50.1z\"/>\n\t\t<path class=\"st13\" d=\"M56.3,54.8v15l13-4.7V50L56.3,54.8z\"/>\n\t\t<path class=\"st5\" d=\"M43.5,50.1l12.8,4.7v15l-12.8-4.7L43.5,50.1z\"/>\n\t</g>\n\t<g>\n\t\t<path class=\"st0\" d=\"M56.5,30.2l12.8,4.7v15l-12.8-4.7V30.2z\"/>\n\t\t<path class=\"st1\" d=\"M43.5,34.9v15l13-4.7v-15L43.5,34.9z\"/>\n\t\t<path class=\"st2\" d=\"M43.5,50l12.8,4.7l13-4.7l-12.8-4.7L43.5,50z\"/>\n\t\t<path class=\"st3\" d=\"M43.5,34.9l12.8,4.7l13-4.7l-12.8-4.7L43.5,34.9z\"/>\n\t\t<path class=\"st15\" d=\"M56.3,39.6v15l13-4.7v-15L56.3,39.6z\"/>\n\t\t<path class=\"st5\" d=\"M43.5,34.9l12.8,4.7v15L43.5,50L43.5,34.9z\"/>\n\t</g>\n\t<g>\n\t\t<path class=\"st0\" d=\"M43.7,50.1l12.8,4.7v15l-12.8-4.7L43.7,50.1z\"/>\n\t\t<path class=\"st1\" d=\"M30.7,54.8v15l13-4.7v-15L30.7,54.8z\"/>\n\t\t<path class=\"st2\" d=\"M30.7,69.8l12.8,4.7l13-4.7l-12.8-4.7L30.7,69.8z\"/>\n\t\t<path class=\"st3\" d=\"M30.7,54.8l12.8,4.7l13-4.7l-12.8-4.7L30.7,54.8z\"/>\n\t\t<path class=\"st15\" d=\"M43.5,59.4v15l13-4.7v-15L43.5,59.4z\"/>\n\t\t<path class=\"st16\" d=\"M30.7,54.8l12.8,4.7v15l-12.8-4.7V54.8z\"/>\n\t</g>\n\t<g>\n\t\t<path class=\"st0\" d=\"M43.7,34.9l12.8,4.7v15l-12.8-4.7L43.7,34.9z\"/>\n\t\t<path class=\"st1\" d=\"M30.7,39.6v15l13-4.7v-15L30.7,39.6z\"/>\n\t\t<path class=\"st2\" d=\"M30.7,54.6l12.8,4.7l13-4.7l-12.8-4.7L30.7,54.6z\"/>\n\t\t<path class=\"st16\" d=\"M30.7,39.6l12.8,4.7l13-4.7l-12.8-4.7L30.7,39.6z\"/>\n\t\t<path class=\"st15\" d=\"M43.5,44.3v15l13-4.7v-15L43.5,44.3z\"/>\n\t\t<path class=\"st16\" d=\"M30.7,39.6l12.8,4.7v15l-12.8-4.7V39.6z\"/>\n\t</g>\n\t<g transform=\"translate(-1683.66 -513.275) scale(.65177)\">\n\t\t<g>\n\t\t\t<path class=\"st6\" d=\"M2669.9,810.6l19.6,7.1v23.1l-19.6-7.1V810.6z\"/>\n\t\t\t<path class=\"st7\" d=\"M2650,817.8v23.1l19.9-7.2v-23.1L2650,817.8z\"/>\n\t\t\t<path class=\"st8\" d=\"M2650,840.9l19.6,7.1l19.9-7.2l-19.6-7.1L2650,840.9z\"/>\n\t\t\t<path class=\"st17\" d=\"M2650,817.8l19.6,7.1l19.9-7.2l-19.6-7.1L2650,817.8z\"/>\n\t\t\t<path class=\"st18\" d=\"M2669.6,824.9V848l19.9-7.2v-23.1L2669.6,824.9z\"/>\n\t\t\t<path class=\"st17\" d=\"M2650,817.8l19.6,7.1V848l-19.6-7.1V817.8z\"/>\n\t\t</g>\n\t\t\n\t\t\t<ellipse transform=\"matrix(0.5736 -0.8191 0.8191 0.5736 458.602 2548.4453)\" class=\"st12\" cx=\"2677.1\" cy=\"833.7\" rx=\"3.1\" ry=\"2.2\"/>\n\t</g>\n</g>\n</svg>",
    "palette": [
      "#3775A9",
      "#CCCCCC",
      "#E9E9FF",
      "#353564"
    ]
  },
  {
    "id": "python",
    "slug": "python",
    "name": "Python",
    "enName": "Python",
    "svgFile": "python.svg",
    "category": "dev",
    "categoryName": "编程语言与开发",
    "brandColor": "#3776AB",
    "description": "Python（Python）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Python",
      "Python",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "编程语言与开发",
      "python"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:url(#SVGID_1_);}\n\t.st1{fill:url(#SVGID_2_);}\n</style>\n<g id=\"python\">\n\t\n\t\t<linearGradient id=\"SVGID_1_\" gradientUnits=\"userSpaceOnUse\" x1=\"262.8597\" y1=\"682.0263\" x2=\"262.8958\" y2=\"682.0263\" gradientTransform=\"matrix(1849.2675 0 0 -1853.3917 -486092.9063 1264100.5)\">\n\t\t<stop  offset=\"0\" style=\"stop-color:#387EB8\"/>\n\t\t<stop  offset=\"1\" style=\"stop-color:#366994\"/>\n\t</linearGradient>\n\t<path class=\"st0\" d=\"M49.7,5.2c-22.8,0-21.4,9.9-21.4,9.9l0,10.3h21.8v3.1H19.6c0,0-14.6-1.7-14.6,21.4c0,23.1,12.8,22.2,12.8,22.2\n\t\th7.6V61.4c0,0-0.4-12.8,12.6-12.8h21.6c0,0,12.1,0.2,12.1-11.7V17.2C71.7,17.2,73.6,5.2,49.7,5.2z M37.7,12.1\n\t\tc2.2,0,3.9,1.8,3.9,3.9c0,0,0,0,0,0c0,2.2-1.8,3.9-3.9,3.9c0,0,0,0,0,0c-2.2,0-3.9-1.8-3.9-3.9c0,0,0,0,0,0\n\t\tC33.7,13.9,35.5,12.1,37.7,12.1C37.6,12.1,37.7,12.1,37.7,12.1z\"/>\n\t\n\t\t<linearGradient id=\"SVGID_2_\" gradientUnits=\"userSpaceOnUse\" x1=\"262.5306\" y1=\"682.3631\" x2=\"262.5564\" y2=\"682.3386\" gradientTransform=\"matrix(1849.2671 0 0 -1853.3918 -485448.375 1264728)\">\n\t\t<stop  offset=\"0\" style=\"stop-color:#FFE052\"/>\n\t\t<stop  offset=\"1\" style=\"stop-color:#FFC331\"/>\n\t</linearGradient>\n\t<path class=\"st1\" d=\"M50.3,94.8c22.8,0,21.4-9.9,21.4-9.9l0-10.3H49.9v-3.1h30.5c0,0,14.6,1.7,14.6-21.4\n\t\tc0-23.1-12.8-22.2-12.8-22.2h-7.6v10.7c0,0,0.4,12.8-12.6,12.8H40.4c0,0-12.1-0.2-12.1,11.7v19.7C28.3,82.8,26.4,94.8,50.3,94.8\n\t\tL50.3,94.8z M62.3,87.9c-2.2,0-3.9-1.8-3.9-3.9c0,0,0,0,0,0c0-2.2,1.8-3.9,3.9-3.9c0,0,0,0,0,0c2.2,0,3.9,1.8,3.9,3.9c0,0,0,0,0,0\n\t\tC66.3,86.1,64.5,87.9,62.3,87.9C62.4,87.9,62.3,87.9,62.3,87.9L62.3,87.9z\"/>\n</g>\n</svg>",
    "palette": [
      "#3776AB",
      "#387EB8",
      "#366994",
      "#FFE052"
    ]
  },
  {
    "id": "qiuwenbaike",
    "slug": "qiuwenbaike",
    "name": "求闻百科",
    "enName": "Qiuwenbaike",
    "svgFile": "qiuwenbaike.svg",
    "category": "ai",
    "categoryName": "人工智能与大模型",
    "brandColor": "#3266CC",
    "description": "求闻百科（Qiuwenbaike）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "求闻百科",
      "Qiuwenbaike",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "人工智能与大模型",
      "qiuwenbaike"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#3266CC;}\n</style>\n<g id=\"qiuwenbaike\">\n\t<polygon class=\"st0\" points=\"20,14.1 20,10 5,10 5,12 5,14.1 5,85.9 5,88.8 5,90 20,90 20,85.9 9.1,85.9 9.1,14.1 \t\"/>\n\t<polygon class=\"st0\" points=\"95,14.1 95,10 80,10 80,14.1 90.9,14.1 90.9,85.9 80,85.9 80,90 95,90 95,85.9 95,85.9 95,14.1 \t\"/>\n\t<path d=\"M27.6,71.9L27.6,71.9c0.6-0.1,1.4-0.1,1.9-0.5c1.7-1.3,3.4-2.7,5.1-4.1c3.3-2.9,6.2-6.1,9-9.4c1-1.2,1.9-2.5,2.4-4.1\n\t\tc0.3-1,1-1.9,1.6-2.7c0.9-1,1.1-2,0.4-3.2c-1-1.7-0.9-3.5-0.7-5.4c0.1-1.1,0-1.4-1-1.8c-3.6-1.5-7.2-3.2-11-4\n\t\tc-0.4-0.1-1.1-0.2-1.1-0.2s1.3-0.6,1.9-0.8c4.3-1.2,8.3-3.1,11.9-5.8c0.2-0.1,0.4-0.4,0.4-0.5c-0.2-1.7-0.3-3.4-1.2-4.9\n\t\tc-0.5-1-1.3-1.7-2.5-1.8c-0.4,0-0.7-0.3-0.6-0.7c0.3-2.3,0.9-4.5,3.2-5.7c1-0.5,2-1.1,3-1.6c0.1-0.1,0.4,0,0.5,0.1\n\t\tc1.7,1.8,3.3,3.7,5,5.5c0.7,0.9,1.3,1.8,0.9,3.1c-0.2,0.5,0.4,0.5,0.8,0.6c0.9,0.1,1.8,0.1,2.7,0.3c1.2,0.2,2.3,0.7,3.2,1.5\n\t\tc1.1,0.9,1.1,1.7,0.2,2.7c-0.8,0.8-1.6,1.6-2.5,2.3c-3,2.3-4.7,5.3-5.3,8.9c-0.6,3.8-1,7.6-1.5,11.4c-0.1,0.8-0.1,1.7-0.1,2.5\n\t\tc0,0.4,0.1,0.5,0.4,0.3c0.6-0.3,1.2-0.6,1.7-1.1c2.6-2.3,5-4.9,7.2-7.6c0.9-1.1,1.5-2.4,1.4-4c0-0.7-0.3-1.2-0.9-1.6\n\t\tc-0.3-0.2-0.6-0.6-0.9-0.9c0.4-0.2,0.8-0.3,1.2-0.5c0.2-0.1,0.4-0.1,0.6-0.1c1.1-0.2,1.2-0.2,1.4-1.3c0.1-0.6,0.2-0.5,0.6-0.2\n\t\tc1.7,1.4,2,3.4,2.4,5.4c0.5,2.6-0.4,4.5-2.2,6.3c-1.2,1.2-2.5,2.2-4,3c-3.3,1.7-6.3,3.9-9.1,6.3c-0.3,0.2-0.4,0.6-0.6,0.8\n\t\tc0.3,0.2,0.6,0.5,1,0.6c1.5,0.3,3.1,0.4,4.5-0.3c2.1-1.1,4.3-1,6.5-0.6c0.6,0.1,1.4-0.2,2.1-0.2c0.4,0,0.9,0,1.2,0.2\n\t\tc2.2,1.5,3.7,3.5,4.4,6.1c0.1,0.3,0.1,0.7,0.1,1.1c0,1-0.5,1.5-1.6,1.7c-0.9,0.1-1.8,0.3-2.6,0.6c-1.4,0.5-2.6,0.2-3.7-0.5\n\t\tc-0.8-0.5-1.5-1.2-2.2-1.9c-2.4-2.3-5.4-3.4-8.6-3.8c-0.6-0.1-0.9,0.2-1,0.7c-0.3,1.7-0.6,3.5-0.8,5.2c-0.5,5.1-0.6,10.1-0.5,15.2\n\t\tc0,0.1,0,0.2,0,0.2c0,1.7-0.4,2.2-2,2.5c-2.5,0.6-4.7,0.1-6.6-1.6c-1.4-1.3-2.7-2.5-4-3.9c-0.7-0.7-1.3-1.6-1-2.7\n\t\tc0.1-0.6,0.4-0.8,1-0.5c1,0.5,2,1,3,1.5c0.3,0.1,0.6,0.2,0.9,0.3c1.1,0.2,1.4,0,1.8-1.1c0.8-1.9,0.7-3.8,0.4-5.8\n\t\tc-0.3-2.2-0.2-4.5-0.2-6.8c0-1.9,0.1-3.8,0.2-5.7c0-0.1-0.1-0.3-0.1-0.4c-0.1,0.1-0.2,0.2-0.3,0.3c-1,1.6-2,3.1-3,4.7\n\t\tc-3.2,5.2-6.8,10.1-10.9,14.6c-0.8,0.8-1.7,1.5-2.6,2.1c-0.9,0.7-1.9,0.6-2.9,0c-1.8-1-2.7-2.5-2.4-4.6c0.1-0.7,0.1-1.4,0.2-2.1\n\t\tc0.2-1.7,0.7-3.2,2-4.5c2.1-2.2,3.4-4.9,4.8-7.6c0.6-1.3,1.1-2.6,1.6-3.9c0.4-1,0-1.6-1-1.8c-2-0.5-3.7-1.5-5.2-2.8\n\t\tc-1.1-0.9-1.1-1.1,0.1-1.7c1.8-0.9,3.7-1.8,5.6-2.7c1.1-0.5,2.3-0.4,3.4,0c1.2,0.4,2.3,0.9,3.4,1.4c1.7,0.8,2.1,2.4,1.3,4\n\t\tc-0.3,0.5-0.7,1-1.1,1.5c-2.4,2.9-4.9,5.6-7.1,8.6c-1.5,2-2.9,4.1-3.6,6.6C27.4,71.2,27.5,71.6,27.6,71.9\"/>\n\t<path d=\"M81,24.2c0,0.7-0.5,1.4-1,1.9c-0.7,0.8-1.6,1.5-2.4,2.1c-0.8,0.6-1.5,0.5-2.2-0.2c-0.7-0.8-1.3-1.7-1.9-2.6\n\t\tc-0.6-0.9-1-1.8-1.6-2.7c-0.6-1-1.4-1.7-2.6-2c-0.1,0-0.3-0.2-0.4-0.3c0.1-0.1,0.2-0.2,0.3-0.3c0.8-0.6,1.6-1.2,2.4-1.9\n\t\tc0.7-0.6,1.5-0.6,2.3-0.4c2.8,0.6,4.9,2.1,6.4,4.4C80.7,22.8,81.1,23.5,81,24.2z\"/>\n</g>\n</svg>",
    "palette": [
      "#3266CC"
    ],
    "darkSvgFile": "qiuwenbaike_on_dark.svg",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#3266CC;}\n\t.st1{fill:#CCCCCC;}\n</style>\n<g id=\"qiuwenbaike_on_dark\">\n\t<polygon class=\"st0\" points=\"20,14.1 20,10 5,10 5,12 5,14.1 5,85.9 5,88.8 5,90 20,90 20,85.9 9.1,85.9 9.1,14.1 \t\"/>\n\t<polygon class=\"st0\" points=\"95,14.1 95,10 80,10 80,14.1 90.9,14.1 90.9,85.9 80,85.9 80,90 95,90 95,85.9 95,85.9 95,14.1 \t\"/>\n\t<path class=\"st1\" d=\"M27.6,71.9L27.6,71.9c0.6-0.1,1.4-0.1,1.9-0.5c1.7-1.3,3.4-2.7,5.1-4.1c3.3-2.9,6.2-6.1,9-9.4\n\t\tc1-1.2,1.9-2.5,2.4-4.1c0.3-1,1-1.9,1.6-2.7c0.9-1,1.1-2,0.4-3.2c-1-1.7-0.9-3.5-0.7-5.4c0.1-1.1,0-1.4-1-1.8\n\t\tc-3.6-1.5-7.2-3.2-11-4c-0.4-0.1-1.1-0.2-1.1-0.2s1.3-0.6,1.9-0.8c4.3-1.2,8.3-3.1,11.9-5.8c0.2-0.1,0.4-0.4,0.4-0.5\n\t\tc-0.2-1.7-0.3-3.4-1.2-4.9c-0.5-1-1.3-1.7-2.5-1.8c-0.4,0-0.7-0.3-0.6-0.7c0.3-2.3,0.9-4.5,3.2-5.7c1-0.5,2-1.1,3-1.6\n\t\tc0.1-0.1,0.4,0,0.5,0.1c1.7,1.8,3.3,3.7,5,5.5c0.7,0.9,1.3,1.8,0.9,3.1c-0.2,0.5,0.4,0.5,0.8,0.6c0.9,0.1,1.8,0.1,2.7,0.3\n\t\tc1.2,0.2,2.3,0.7,3.2,1.5c1.1,0.9,1.1,1.7,0.2,2.7c-0.8,0.8-1.6,1.6-2.5,2.3c-3,2.3-4.7,5.3-5.3,8.9c-0.6,3.8-1,7.6-1.5,11.4\n\t\tc-0.1,0.8-0.1,1.7-0.1,2.5c0,0.4,0.1,0.5,0.4,0.3c0.6-0.3,1.2-0.6,1.7-1.1c2.6-2.3,5-4.9,7.2-7.6c0.9-1.1,1.5-2.4,1.4-4\n\t\tc0-0.7-0.3-1.2-0.9-1.6c-0.3-0.2-0.6-0.6-0.9-0.9c0.4-0.2,0.8-0.3,1.2-0.5c0.2-0.1,0.4-0.1,0.6-0.1c1.1-0.2,1.2-0.2,1.4-1.3\n\t\tc0.1-0.6,0.2-0.5,0.6-0.2c1.7,1.4,2,3.4,2.4,5.4c0.5,2.6-0.4,4.5-2.2,6.3c-1.2,1.2-2.5,2.2-4,3c-3.3,1.7-6.3,3.9-9.1,6.3\n\t\tc-0.3,0.2-0.4,0.6-0.6,0.8c0.3,0.2,0.6,0.5,1,0.6c1.5,0.3,3.1,0.4,4.5-0.3c2.1-1.1,4.3-1,6.5-0.6c0.6,0.1,1.4-0.2,2.1-0.2\n\t\tc0.4,0,0.9,0,1.2,0.2c2.2,1.5,3.7,3.5,4.4,6.1c0.1,0.3,0.1,0.7,0.1,1.1c0,1-0.5,1.5-1.6,1.7c-0.9,0.1-1.8,0.3-2.6,0.6\n\t\tc-1.4,0.5-2.6,0.2-3.7-0.5c-0.8-0.5-1.5-1.2-2.2-1.9c-2.4-2.3-5.4-3.4-8.6-3.8c-0.6-0.1-0.9,0.2-1,0.7c-0.3,1.7-0.6,3.5-0.8,5.2\n\t\tc-0.5,5.1-0.6,10.1-0.5,15.2c0,0.1,0,0.2,0,0.2c0,1.7-0.4,2.2-2,2.5c-2.5,0.6-4.7,0.1-6.6-1.6c-1.4-1.3-2.7-2.5-4-3.9\n\t\tc-0.7-0.7-1.3-1.6-1-2.7c0.1-0.6,0.4-0.8,1-0.5c1,0.5,2,1,3,1.5c0.3,0.1,0.6,0.2,0.9,0.3c1.1,0.2,1.4,0,1.8-1.1\n\t\tc0.8-1.9,0.7-3.8,0.4-5.8c-0.3-2.2-0.2-4.5-0.2-6.8c0-1.9,0.1-3.8,0.2-5.7c0-0.1-0.1-0.3-0.1-0.4c-0.1,0.1-0.2,0.2-0.3,0.3\n\t\tc-1,1.6-2,3.1-3,4.7c-3.2,5.2-6.8,10.1-10.9,14.6c-0.8,0.8-1.7,1.5-2.6,2.1c-0.9,0.7-1.9,0.6-2.9,0c-1.8-1-2.7-2.5-2.4-4.6\n\t\tc0.1-0.7,0.1-1.4,0.2-2.1c0.2-1.7,0.7-3.2,2-4.5c2.1-2.2,3.4-4.9,4.8-7.6c0.6-1.3,1.1-2.6,1.6-3.9c0.4-1,0-1.6-1-1.8\n\t\tc-2-0.5-3.7-1.5-5.2-2.8c-1.1-0.9-1.1-1.1,0.1-1.7c1.8-0.9,3.7-1.8,5.6-2.7c1.1-0.5,2.3-0.4,3.4,0c1.2,0.4,2.3,0.9,3.4,1.4\n\t\tc1.7,0.8,2.1,2.4,1.3,4c-0.3,0.5-0.7,1-1.1,1.5c-2.4,2.9-4.9,5.6-7.1,8.6c-1.5,2-2.9,4.1-3.6,6.6C27.4,71.2,27.5,71.6,27.6,71.9\"/>\n\t<path class=\"st1\" d=\"M81,24.2c0,0.7-0.5,1.4-1,1.9c-0.7,0.8-1.6,1.5-2.4,2.1c-0.8,0.6-1.5,0.5-2.2-0.2c-0.7-0.8-1.3-1.7-1.9-2.6\n\t\tc-0.6-0.9-1-1.8-1.6-2.7c-0.6-1-1.4-1.7-2.6-2c-0.1,0-0.3-0.2-0.4-0.3c0.1-0.1,0.2-0.2,0.3-0.3c0.8-0.6,1.6-1.2,2.4-1.9\n\t\tc0.7-0.6,1.5-0.6,2.3-0.4c2.8,0.6,4.9,2.1,6.4,4.4C80.7,22.8,81.1,23.5,81,24.2z\"/>\n</g>\n</svg>"
  },
  {
    "id": "qiuwenbaike_on_dark",
    "slug": "qiuwenbaike_on_dark",
    "name": "求闻百科（暗色模式）",
    "enName": "Qiuwenbaike_on_dark",
    "svgFile": "qiuwenbaike_on_dark.svg",
    "darkSvgFile": "qiuwenbaike_on_dark.svg",
    "category": "ai",
    "categoryName": "人工智能与大模型",
    "brandColor": "#3266CC",
    "description": "求闻百科（暗色模式）（Qiuwenbaike_on_dark）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "求闻百科（暗色模式）",
      "Qiuwenbaike_on_dark",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "人工智能与大模型",
      "qiuwenbaike_on_dark"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#3266CC;}\n\t.st1{fill:#CCCCCC;}\n</style>\n<g id=\"qiuwenbaike_on_dark\">\n\t<polygon class=\"st0\" points=\"20,14.1 20,10 5,10 5,12 5,14.1 5,85.9 5,88.8 5,90 20,90 20,85.9 9.1,85.9 9.1,14.1 \t\"/>\n\t<polygon class=\"st0\" points=\"95,14.1 95,10 80,10 80,14.1 90.9,14.1 90.9,85.9 80,85.9 80,90 95,90 95,85.9 95,85.9 95,14.1 \t\"/>\n\t<path class=\"st1\" d=\"M27.6,71.9L27.6,71.9c0.6-0.1,1.4-0.1,1.9-0.5c1.7-1.3,3.4-2.7,5.1-4.1c3.3-2.9,6.2-6.1,9-9.4\n\t\tc1-1.2,1.9-2.5,2.4-4.1c0.3-1,1-1.9,1.6-2.7c0.9-1,1.1-2,0.4-3.2c-1-1.7-0.9-3.5-0.7-5.4c0.1-1.1,0-1.4-1-1.8\n\t\tc-3.6-1.5-7.2-3.2-11-4c-0.4-0.1-1.1-0.2-1.1-0.2s1.3-0.6,1.9-0.8c4.3-1.2,8.3-3.1,11.9-5.8c0.2-0.1,0.4-0.4,0.4-0.5\n\t\tc-0.2-1.7-0.3-3.4-1.2-4.9c-0.5-1-1.3-1.7-2.5-1.8c-0.4,0-0.7-0.3-0.6-0.7c0.3-2.3,0.9-4.5,3.2-5.7c1-0.5,2-1.1,3-1.6\n\t\tc0.1-0.1,0.4,0,0.5,0.1c1.7,1.8,3.3,3.7,5,5.5c0.7,0.9,1.3,1.8,0.9,3.1c-0.2,0.5,0.4,0.5,0.8,0.6c0.9,0.1,1.8,0.1,2.7,0.3\n\t\tc1.2,0.2,2.3,0.7,3.2,1.5c1.1,0.9,1.1,1.7,0.2,2.7c-0.8,0.8-1.6,1.6-2.5,2.3c-3,2.3-4.7,5.3-5.3,8.9c-0.6,3.8-1,7.6-1.5,11.4\n\t\tc-0.1,0.8-0.1,1.7-0.1,2.5c0,0.4,0.1,0.5,0.4,0.3c0.6-0.3,1.2-0.6,1.7-1.1c2.6-2.3,5-4.9,7.2-7.6c0.9-1.1,1.5-2.4,1.4-4\n\t\tc0-0.7-0.3-1.2-0.9-1.6c-0.3-0.2-0.6-0.6-0.9-0.9c0.4-0.2,0.8-0.3,1.2-0.5c0.2-0.1,0.4-0.1,0.6-0.1c1.1-0.2,1.2-0.2,1.4-1.3\n\t\tc0.1-0.6,0.2-0.5,0.6-0.2c1.7,1.4,2,3.4,2.4,5.4c0.5,2.6-0.4,4.5-2.2,6.3c-1.2,1.2-2.5,2.2-4,3c-3.3,1.7-6.3,3.9-9.1,6.3\n\t\tc-0.3,0.2-0.4,0.6-0.6,0.8c0.3,0.2,0.6,0.5,1,0.6c1.5,0.3,3.1,0.4,4.5-0.3c2.1-1.1,4.3-1,6.5-0.6c0.6,0.1,1.4-0.2,2.1-0.2\n\t\tc0.4,0,0.9,0,1.2,0.2c2.2,1.5,3.7,3.5,4.4,6.1c0.1,0.3,0.1,0.7,0.1,1.1c0,1-0.5,1.5-1.6,1.7c-0.9,0.1-1.8,0.3-2.6,0.6\n\t\tc-1.4,0.5-2.6,0.2-3.7-0.5c-0.8-0.5-1.5-1.2-2.2-1.9c-2.4-2.3-5.4-3.4-8.6-3.8c-0.6-0.1-0.9,0.2-1,0.7c-0.3,1.7-0.6,3.5-0.8,5.2\n\t\tc-0.5,5.1-0.6,10.1-0.5,15.2c0,0.1,0,0.2,0,0.2c0,1.7-0.4,2.2-2,2.5c-2.5,0.6-4.7,0.1-6.6-1.6c-1.4-1.3-2.7-2.5-4-3.9\n\t\tc-0.7-0.7-1.3-1.6-1-2.7c0.1-0.6,0.4-0.8,1-0.5c1,0.5,2,1,3,1.5c0.3,0.1,0.6,0.2,0.9,0.3c1.1,0.2,1.4,0,1.8-1.1\n\t\tc0.8-1.9,0.7-3.8,0.4-5.8c-0.3-2.2-0.2-4.5-0.2-6.8c0-1.9,0.1-3.8,0.2-5.7c0-0.1-0.1-0.3-0.1-0.4c-0.1,0.1-0.2,0.2-0.3,0.3\n\t\tc-1,1.6-2,3.1-3,4.7c-3.2,5.2-6.8,10.1-10.9,14.6c-0.8,0.8-1.7,1.5-2.6,2.1c-0.9,0.7-1.9,0.6-2.9,0c-1.8-1-2.7-2.5-2.4-4.6\n\t\tc0.1-0.7,0.1-1.4,0.2-2.1c0.2-1.7,0.7-3.2,2-4.5c2.1-2.2,3.4-4.9,4.8-7.6c0.6-1.3,1.1-2.6,1.6-3.9c0.4-1,0-1.6-1-1.8\n\t\tc-2-0.5-3.7-1.5-5.2-2.8c-1.1-0.9-1.1-1.1,0.1-1.7c1.8-0.9,3.7-1.8,5.6-2.7c1.1-0.5,2.3-0.4,3.4,0c1.2,0.4,2.3,0.9,3.4,1.4\n\t\tc1.7,0.8,2.1,2.4,1.3,4c-0.3,0.5-0.7,1-1.1,1.5c-2.4,2.9-4.9,5.6-7.1,8.6c-1.5,2-2.9,4.1-3.6,6.6C27.4,71.2,27.5,71.6,27.6,71.9\"/>\n\t<path class=\"st1\" d=\"M81,24.2c0,0.7-0.5,1.4-1,1.9c-0.7,0.8-1.6,1.5-2.4,2.1c-0.8,0.6-1.5,0.5-2.2-0.2c-0.7-0.8-1.3-1.7-1.9-2.6\n\t\tc-0.6-0.9-1-1.8-1.6-2.7c-0.6-1-1.4-1.7-2.6-2c-0.1,0-0.3-0.2-0.4-0.3c0.1-0.1,0.2-0.2,0.3-0.3c0.8-0.6,1.6-1.2,2.4-1.9\n\t\tc0.7-0.6,1.5-0.6,2.3-0.4c2.8,0.6,4.9,2.1,6.4,4.4C80.7,22.8,81.1,23.5,81,24.2z\"/>\n</g>\n</svg>",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#3266CC;}\n\t.st1{fill:#CCCCCC;}\n</style>\n<g id=\"qiuwenbaike_on_dark\">\n\t<polygon class=\"st0\" points=\"20,14.1 20,10 5,10 5,12 5,14.1 5,85.9 5,88.8 5,90 20,90 20,85.9 9.1,85.9 9.1,14.1 \t\"/>\n\t<polygon class=\"st0\" points=\"95,14.1 95,10 80,10 80,14.1 90.9,14.1 90.9,85.9 80,85.9 80,90 95,90 95,85.9 95,85.9 95,14.1 \t\"/>\n\t<path class=\"st1\" d=\"M27.6,71.9L27.6,71.9c0.6-0.1,1.4-0.1,1.9-0.5c1.7-1.3,3.4-2.7,5.1-4.1c3.3-2.9,6.2-6.1,9-9.4\n\t\tc1-1.2,1.9-2.5,2.4-4.1c0.3-1,1-1.9,1.6-2.7c0.9-1,1.1-2,0.4-3.2c-1-1.7-0.9-3.5-0.7-5.4c0.1-1.1,0-1.4-1-1.8\n\t\tc-3.6-1.5-7.2-3.2-11-4c-0.4-0.1-1.1-0.2-1.1-0.2s1.3-0.6,1.9-0.8c4.3-1.2,8.3-3.1,11.9-5.8c0.2-0.1,0.4-0.4,0.4-0.5\n\t\tc-0.2-1.7-0.3-3.4-1.2-4.9c-0.5-1-1.3-1.7-2.5-1.8c-0.4,0-0.7-0.3-0.6-0.7c0.3-2.3,0.9-4.5,3.2-5.7c1-0.5,2-1.1,3-1.6\n\t\tc0.1-0.1,0.4,0,0.5,0.1c1.7,1.8,3.3,3.7,5,5.5c0.7,0.9,1.3,1.8,0.9,3.1c-0.2,0.5,0.4,0.5,0.8,0.6c0.9,0.1,1.8,0.1,2.7,0.3\n\t\tc1.2,0.2,2.3,0.7,3.2,1.5c1.1,0.9,1.1,1.7,0.2,2.7c-0.8,0.8-1.6,1.6-2.5,2.3c-3,2.3-4.7,5.3-5.3,8.9c-0.6,3.8-1,7.6-1.5,11.4\n\t\tc-0.1,0.8-0.1,1.7-0.1,2.5c0,0.4,0.1,0.5,0.4,0.3c0.6-0.3,1.2-0.6,1.7-1.1c2.6-2.3,5-4.9,7.2-7.6c0.9-1.1,1.5-2.4,1.4-4\n\t\tc0-0.7-0.3-1.2-0.9-1.6c-0.3-0.2-0.6-0.6-0.9-0.9c0.4-0.2,0.8-0.3,1.2-0.5c0.2-0.1,0.4-0.1,0.6-0.1c1.1-0.2,1.2-0.2,1.4-1.3\n\t\tc0.1-0.6,0.2-0.5,0.6-0.2c1.7,1.4,2,3.4,2.4,5.4c0.5,2.6-0.4,4.5-2.2,6.3c-1.2,1.2-2.5,2.2-4,3c-3.3,1.7-6.3,3.9-9.1,6.3\n\t\tc-0.3,0.2-0.4,0.6-0.6,0.8c0.3,0.2,0.6,0.5,1,0.6c1.5,0.3,3.1,0.4,4.5-0.3c2.1-1.1,4.3-1,6.5-0.6c0.6,0.1,1.4-0.2,2.1-0.2\n\t\tc0.4,0,0.9,0,1.2,0.2c2.2,1.5,3.7,3.5,4.4,6.1c0.1,0.3,0.1,0.7,0.1,1.1c0,1-0.5,1.5-1.6,1.7c-0.9,0.1-1.8,0.3-2.6,0.6\n\t\tc-1.4,0.5-2.6,0.2-3.7-0.5c-0.8-0.5-1.5-1.2-2.2-1.9c-2.4-2.3-5.4-3.4-8.6-3.8c-0.6-0.1-0.9,0.2-1,0.7c-0.3,1.7-0.6,3.5-0.8,5.2\n\t\tc-0.5,5.1-0.6,10.1-0.5,15.2c0,0.1,0,0.2,0,0.2c0,1.7-0.4,2.2-2,2.5c-2.5,0.6-4.7,0.1-6.6-1.6c-1.4-1.3-2.7-2.5-4-3.9\n\t\tc-0.7-0.7-1.3-1.6-1-2.7c0.1-0.6,0.4-0.8,1-0.5c1,0.5,2,1,3,1.5c0.3,0.1,0.6,0.2,0.9,0.3c1.1,0.2,1.4,0,1.8-1.1\n\t\tc0.8-1.9,0.7-3.8,0.4-5.8c-0.3-2.2-0.2-4.5-0.2-6.8c0-1.9,0.1-3.8,0.2-5.7c0-0.1-0.1-0.3-0.1-0.4c-0.1,0.1-0.2,0.2-0.3,0.3\n\t\tc-1,1.6-2,3.1-3,4.7c-3.2,5.2-6.8,10.1-10.9,14.6c-0.8,0.8-1.7,1.5-2.6,2.1c-0.9,0.7-1.9,0.6-2.9,0c-1.8-1-2.7-2.5-2.4-4.6\n\t\tc0.1-0.7,0.1-1.4,0.2-2.1c0.2-1.7,0.7-3.2,2-4.5c2.1-2.2,3.4-4.9,4.8-7.6c0.6-1.3,1.1-2.6,1.6-3.9c0.4-1,0-1.6-1-1.8\n\t\tc-2-0.5-3.7-1.5-5.2-2.8c-1.1-0.9-1.1-1.1,0.1-1.7c1.8-0.9,3.7-1.8,5.6-2.7c1.1-0.5,2.3-0.4,3.4,0c1.2,0.4,2.3,0.9,3.4,1.4\n\t\tc1.7,0.8,2.1,2.4,1.3,4c-0.3,0.5-0.7,1-1.1,1.5c-2.4,2.9-4.9,5.6-7.1,8.6c-1.5,2-2.9,4.1-3.6,6.6C27.4,71.2,27.5,71.6,27.6,71.9\"/>\n\t<path class=\"st1\" d=\"M81,24.2c0,0.7-0.5,1.4-1,1.9c-0.7,0.8-1.6,1.5-2.4,2.1c-0.8,0.6-1.5,0.5-2.2-0.2c-0.7-0.8-1.3-1.7-1.9-2.6\n\t\tc-0.6-0.9-1-1.8-1.6-2.7c-0.6-1-1.4-1.7-2.6-2c-0.1,0-0.3-0.2-0.4-0.3c0.1-0.1,0.2-0.2,0.3-0.3c0.8-0.6,1.6-1.2,2.4-1.9\n\t\tc0.7-0.6,1.5-0.6,2.3-0.4c2.8,0.6,4.9,2.1,6.4,4.4C80.7,22.8,81.1,23.5,81,24.2z\"/>\n</g>\n</svg>",
    "palette": [
      "#3266CC",
      "#CCCCCC"
    ]
  },
  {
    "id": "rabbitmq",
    "slug": "rabbitmq",
    "name": "RabbitMQ",
    "enName": "RabbitMQ",
    "svgFile": "rabbitmq.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#FF6600",
    "description": "RabbitMQ（RabbitMQ）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "RabbitMQ",
      "RabbitMQ",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "rabbitmq"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .cls-1 {\n        fill: #f60;\n        stroke-width: 0px;\n      }\n    </style>\n  </defs>\n  <path class=\"cls-1\" d=\"M86.9,41.5h-26.7c-1.3,0-2.4-1.1-2.4-2.4V11.2c0-2.1-1.7-3.7-3.7-3.7h-9.5c-2.1,0-3.7,1.7-3.7,3.7v27.7c0,1.4-1.2,2.6-2.6,2.6h-8.8c-1.4,0-2.6-1.1-2.6-2.6V11.2c0-2.1-1.6-3.7-3.7-3.7h-9.5c-2.1,0-3.7,1.7-3.7,3.7v78c0,1.8,1.5,3.3,3.3,3.3h73.7c1.8,0,3.3-1.5,3.3-3.3v-44.4c0-1.8-1.5-3.3-3.3-3.3ZM74.3,70.8c0,2.4-1.9,4.3-4.3,4.3h-7.5c-2.4,0-4.3-1.9-4.3-4.3v-7.5c0-2.4,1.9-4.3,4.3-4.3h7.5c2.4,0,4.3,1.9,4.3,4.3v7.5h0Z\"/>\n</svg>",
    "palette": [
      "#FF6600"
    ]
  },
  {
    "id": "rancher",
    "slug": "rancher",
    "name": "Rancher",
    "enName": "Rancher",
    "svgFile": "rancher.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#2453FF",
    "description": "Rancher（Rancher）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Rancher",
      "Rancher",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "rancher"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#2453FF;}\n</style>\n<g id=\"rancher\">\n\t<path class=\"st0\" d=\"M95,38.1l-1-5.8c-0.3-1.9-1-3.4-1.6-3.4c-0.6,0-1.1,1.6-1.1,3.5v1.5c0,1.9-1.6,3.5-3.5,3.5h-1.5\n\t\tc-0.1,0-0.2,0-0.3,0v4.2c0.1,0,0.2,0,0.3,0H92C94,41.5,95.3,40,95,38.1\"/>\n\t<path class=\"st0\" d=\"M81.1,33.2h-9.4c-0.1,0-0.1,0-0.2,0H62c-0.1,0-0.2,0-0.3,0v-0.9c0-1.9-0.5-3.5-1.1-3.5s-1.3,1.5-1.6,3.4\n\t\tl-1,5.8c-0.3,1.9,1,3.4,2.9,3.4h5.8c0.6,0,1.2-0.1,1.6-0.3c-0.2,1-1,1.7-2.1,1.7h-8.1c-1.3,0-2.3-1.2-2.1-2.5l0.8-4.9\n\t\tc0.2-1.3-0.8-2.5-2.1-2.5H14.6c-0.9,0-1.6,0.5-1.9,1.3L5.1,46c-0.1,0.2-0.1,0.4,0,0.6l1.5,1.8c0.2,0.2,0.5,0.3,0.7,0.1l5.1-4V69\n\t\tc0,1.2,0.9,2.1,2.1,2.1H26c1.2,0,2.1-0.9,2.1-2.1v-8.5c0-1.2,0.9-2.1,2.1-2.1h28.5c1.2,0,2.1,0.9,2.1,2.1V69c0,1.2,0.9,2.1,2.1,2.1\n\t\th11.4c1.2,0,2.1-0.9,2.1-2.1v-9.3h-6.1c-1.9,0-3.5-1.6-3.5-3.5v-5.9c0-1.1,0.5-2.1,1.4-2.7v7.1c0,1.9,1.6,3.5,3.5,3.5h9.3\n\t\tc1.9,0,3.5-1.6,3.5-3.5v-18C84.6,34.7,83,33.2,81.1,33.2\"/>\n</g>\n</svg>",
    "palette": [
      "#2453FF"
    ]
  },
  {
    "id": "redis",
    "slug": "redis",
    "name": "Redis",
    "enName": "Redis",
    "svgFile": "redis.svg",
    "category": "cloud",
    "categoryName": "云原生与基础设施",
    "brandColor": "#DC382D",
    "description": "Redis（Redis）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Redis",
      "Redis",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "云原生与基础设施",
      "redis"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#912626;}\n\t.st1{fill:#C6302B;}\n\t.st2{fill:#FFFFFF;}\n\t.st3{fill:#621B1C;}\n\t.st4{fill:#9A2928;}\n</style>\n<g id=\"redis\">\n\t<path class=\"st0\" d=\"M91.5,70.8c-4.8,2.5-29.7,12.7-35,15.5C51.2,89,48.3,89,44.1,87c-4.2-2-30.7-12.7-35.4-15\n\t\tC6.3,70.9,5,69.9,5,69v-9.1c0,0,34.5-7.5,40-9.5c5.6-2,7.5-2.1,12.2-0.3c4.7,1.7,33.1,6.8,37.7,8.6l0,9\n\t\tC95,68.5,93.9,69.5,91.5,70.8\"/>\n\t<path class=\"st1\" d=\"M91.5,61.7c-4.8,2.5-29.7,12.7-35,15.5C51.2,80,48.3,80,44.1,78c-4.2-2-30.7-12.7-35.4-15\n\t\tc-4.8-2.3-4.9-3.8-0.2-5.7c4.7-1.8,31-12.2,36.6-14.2c5.6-2,7.5-2.1,12.2-0.3c4.7,1.7,29.5,11.6,34.1,13.3\n\t\tC96.1,57.8,96.3,59.2,91.5,61.7\"/>\n\t<path class=\"st0\" d=\"M91.5,56c-4.8,2.5-29.7,12.7-35,15.5c-5.3,2.8-8.2,2.7-12.4,0.7c-4.2-2-30.7-12.7-35.4-15\n\t\tc-2.4-1.1-3.6-2.1-3.6-3v-9.1c0,0,34.5-7.5,40-9.5c5.6-2,7.5-2.1,12.2-0.3c4.7,1.7,33.1,6.8,37.7,8.6l0,9\n\t\tC95,53.8,93.9,54.8,91.5,56\"/>\n\t<path class=\"st1\" d=\"M91.5,47c-4.8,2.5-29.7,12.7-35,15.5c-5.3,2.8-8.2,2.7-12.4,0.7c-4.2-2-30.7-12.7-35.4-15\n\t\tc-4.8-2.3-4.9-3.8-0.2-5.7c4.7-1.8,31-12.2,36.6-14.2c5.6-2,7.5-2.1,12.2-0.3c4.7,1.7,29.5,11.6,34.1,13.3\n\t\tC96.1,43.1,96.3,44.5,91.5,47\"/>\n\t<path class=\"st0\" d=\"M91.5,40.8c-4.8,2.5-29.7,12.7-35,15.5C51.2,59,48.3,59,44.1,57c-4.2-2-30.7-12.7-35.4-15\n\t\tC6.3,40.9,5,39.9,5,39v-9.1c0,0,34.5-7.5,40-9.5c5.6-2,7.5-2.1,12.2-0.3c4.7,1.7,33.1,6.8,37.7,8.6l0,9\n\t\tC95,38.5,93.9,39.5,91.5,40.8\"/>\n\t<path class=\"st1\" d=\"M91.5,31.7c-4.8,2.5-29.7,12.7-35,15.5C51.2,50,48.3,50,44.1,48c-4.2-2-30.7-12.7-35.4-15\n\t\tc-4.8-2.3-4.9-3.8-0.2-5.7c4.7-1.8,31-12.2,36.6-14.2c5.6-2,7.5-2.1,12.2-0.3c4.7,1.7,29.5,11.6,34.1,13.3\n\t\tC96.1,27.8,96.3,29.2,91.5,31.7\"/>\n\t<path class=\"st2\" d=\"M61,22.9l-7.7,0.8l-1.7,4.2l-2.8-4.7l-8.9-0.8l6.7-2.4l-2-3.7l6.2,2.4l5.9-1.9L55,20.6L61,22.9 M51.1,43.1\n\t\tl-14.4-6l20.7-3.2L51.1,43.1 M31,25.2c6.1,0,11.1,1.9,11.1,4.3c0,2.4-5,4.3-11.1,4.3S20,31.9,20,29.5C20,27.1,24.9,25.2,31,25.2\"/>\n\t<path class=\"st3\" d=\"M70.1,24l12.2,4.8l-12.2,4.8L70.1,24\"/>\n\t<path class=\"st4\" d=\"M56.6,29.4L70.1,24l0,9.7l-1.3,0.5L56.6,29.4\"/>\n</g>\n</svg>",
    "palette": [
      "#DC382D",
      "#912626",
      "#C6302B",
      "#621B1C"
    ]
  },
  {
    "id": "rocketmq",
    "slug": "rocketmq",
    "name": "RocketMQ",
    "enName": "RocketMQ",
    "svgFile": "rocketmq.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#FD6500",
    "description": "RocketMQ（RocketMQ）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "RocketMQ",
      "RocketMQ",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "rocketmq"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#FD6500;}\n\t.st1{fill:none;stroke:#FD6500;stroke-width:2.8346;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:11.3386;}\n</style>\n<g id=\"rocketmq\">\n\t<path id=\"path1452\" class=\"st0\" d=\"M47.9,93c-1.9-2.4-4.1-7.1-4.6-9.7L43,81.4h6.9c5.4,0,6.9,0.1,6.9,0.6c0,1.3-1.5,5.8-2.7,7.7\n\t\tc-1.2,2.2-3.8,5.3-4.3,5.2C49.6,95,48.8,94.1,47.9,93z M30.9,77.3c-4.7-11.3-4.6-25.4,0.2-39.9c2.9-8.8,9.9-21.3,16.5-29.6L49.9,5\n\t\tl1.6,1.9c2.9,3.3,9.8,14,12.3,18.9c4.9,9.7,7.7,18.7,8.5,27.9c0.7,8.6-0.7,18.1-3.6,24.5l-1.3,2.7l-2.7-1.6l-2.7-1.6H49.8\n\t\tc-9.2,0-12.3,0.1-13,0.6c-0.5,0.3-1.7,1.1-2.6,1.7l-1.7,1L30.9,77.3z M65.9,70.6c2.9-9.8,2-23.5-2.4-35c-2.6-6.8-7.8-16.2-12-21.6\n\t\tc-1.3-1.7-1.5-1.7-2.3-1c-1.7,1.5-7,9.8-9.5,15c-7.2,14.5-9.3,30-5.7,42.4l0.7,2.5H50h15.3L65.9,70.6z M17.4,79.4\n\t\tc0.1-0.6,0.4-2.1,0.6-3.4c0.3-2.1,0.7-2.7,3.3-5.4l3-3.1l0,1.9c0,2.4,1.1,6.7,2.4,9.2l1,1.9h-5.2C17.2,80.4,17.2,80.4,17.4,79.4\n\t\tL17.4,79.4z M73.5,78c1-2.3,2-6.1,2.3-8.8c0.1-1.1,0.2-1.1,2.9,1.4c2.6,2.5,2.8,2.8,3.4,6.1c0.4,1.9,0.7,3.6,0.7,3.6\n\t\tc0,0.1-2.3,0.1-5.1,0.1h-5.1L73.5,78z\"/>\n\t<circle id=\"path1454\" class=\"st1\" cx=\"49.2\" cy=\"52.9\" r=\"7.2\"/>\n\t<circle id=\"path1456\" class=\"st0\" cx=\"40.5\" cy=\"42.9\" r=\"2.5\"/>\n\t<circle id=\"path1456-3\" class=\"st0\" cx=\"39.1\" cy=\"61\" r=\"3\"/>\n\t<circle id=\"path1456-3-6\" class=\"st0\" cx=\"58.7\" cy=\"42.5\" r=\"4\"/>\n\t<circle id=\"path1456-3-7\" class=\"st0\" cx=\"58.7\" cy=\"65.4\" r=\"5.3\"/>\n\t\n\t\t<rect id=\"rect1494\" x=\"41.4\" y=\"43.6\" transform=\"matrix(0.7071 -0.7071 0.7071 0.7071 -19.6586 43.5288)\" class=\"st0\" width=\"2.6\" height=\"3.9\"/>\n\t\n\t\t<rect id=\"rect1494-5\" x=\"53.4\" y=\"44.7\" transform=\"matrix(0.7071 -0.7071 0.7071 0.7071 -16.4431 52.6358)\" class=\"st0\" width=\"3.9\" height=\"2.9\">\n\t</rect>\n\t\n\t\t<rect id=\"rect1494-5-3\" x=\"39.9\" y=\"57.4\" transform=\"matrix(0.7071 -0.7071 0.7071 0.7071 -29.2429 46.768)\" class=\"st0\" width=\"3.9\" height=\"2.6\">\n\t</rect>\n\t<polygon id=\"rect1494-5-5\" class=\"st0\" points=\"52.5,60.4 54.8,58.2 57.7,61 55.4,63.2 \t\">\n\t</polygon>\n\t<circle id=\"path1543\" class=\"st0\" cx=\"46\" cy=\"53.3\" r=\"1\"/>\n\t<circle id=\"path1543-6\" class=\"st0\" cx=\"49\" cy=\"53.3\" r=\"1\"/>\n\t<circle id=\"path1543-2\" class=\"st0\" cx=\"52\" cy=\"53.3\" r=\"1\"/>\n</g>\n</svg>",
    "palette": [
      "#FD6500"
    ]
  },
  {
    "id": "sharemania",
    "slug": "sharemania",
    "name": "ShareMania",
    "enName": "ShareMania",
    "svgFile": "sharemania.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#DDB414",
    "description": "ShareMania（ShareMania）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "ShareMania",
      "ShareMania",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "sharemania"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#DDB414;}\n\t.st1{fill:#0250EA;}\n</style>\n<g id=\"sharemania\">\n\t<g>\n\t\t<path class=\"st0\" d=\"M80.6,49.4c-4.7,0-8.5,3.8-8.5,8.5h0c0,3.4,0,5.8,0,8.5c1.7,0,3.4,0,4.8,0c0-0.6,0-2.1,0-3.4\n\t\t\tc2.5,0,5.7,0,7.2,0c0,1.3,0,2.5,0,3.4c1.6,0,3.3,0,4.8,0c0-0.5,0-5.2,0-8.5C89.1,53.2,85.3,49.4,80.6,49.4z M77,57.8\n\t\t\tc0-2,1.6-3.6,3.6-3.6c2,0,3.6,1.6,3.6,3.6H77z\"/>\n\t\t<path class=\"st0\" d=\"M65.9,49.4c0.8,0,4,0,4.8,0c0,5.6,0,16.3,0,16.9c-1,0-3.5,0-4.8,0C65.9,60.9,65.9,50,65.9,49.4z\"/>\n\t\t<polygon class=\"st0\" points=\"52.8,57.4 52.8,66.3 47.9,66.3 47.9,45.3 59.7,57.8 59.7,49.4 64.6,49.4 64.6,69.9 \t\t\"/>\n\t\t<path class=\"st0\" d=\"M38.1,49.4c-4.7,0-8.5,3.8-8.5,8.5h0c0,3.4,0,5.8,0,8.5c1.7,0,3.4,0,4.8,0c0-0.6,0-2.1,0-3.4\n\t\t\tc2.5,0,5.7,0,7.2,0c0,1.3,0,2.5,0,3.4c1.6,0,3.3,0,4.8,0c0-0.5,0-5.2,0-8.5C46.5,53.2,42.8,49.4,38.1,49.4z M34.5,57.8\n\t\t\tc0-2,1.6-3.6,3.6-3.6c2,0,3.6,1.6,3.6,3.6H34.5z\"/>\n\t\t<path class=\"st0\" d=\"M23.4,66.3c0-1.4,0-4.8,0-4.8L19.9,65l-3.5-3.6l0,4.8h-4.8l0-16.9l8.4,8.5l8.4-8.5l0,16.9\n\t\t\tC28.2,66.3,25.3,66.3,23.4,66.3z\"/>\n\t</g>\n\t<g>\n\t\t<g>\n\t\t\t<path class=\"st1\" d=\"M78,35c0-1.6,0-3.1,0-4.8c5.6,0,11.2,0,17,0c0,1.5,0,3.1,0,4.8C89.4,35,83.8,35,78,35z\"/>\n\t\t\t<path class=\"st1\" d=\"M78,41c0-1.6,0-3.1,0-4.8c5.6,0,11.2,0,17,0c0,1.5,0,3.1,0,4.8C89.4,41,83.8,41,78,41z\"/>\n\t\t\t<path class=\"st1\" d=\"M78,47.1c0-1.6,0-3.1,0-4.8c5.6,0,11.2,0,17,0c0,1.5,0,3.1,0,4.8C89.4,47.1,83.8,47.1,78,47.1z\"/>\n\t\t</g>\n\t\t<path class=\"st1\" d=\"M76.6,35.6c0-3-2.2-5.4-4.8-5.4c0,0,0,0,0,0l0,0c-3.3,0-8.7,0-12.1,0c0,5.8,0,11.4,0,16.9c1.6,0,3.2,0,4.8,0\n\t\t\tc0-2,0-4.1,0-6c1.1,0,3,0,3.7,0l3.5,6c0.7,0,4.2,0,4.8,0c-1.1-2-2.6-4.4-3.6-6.2C75.1,40.3,76.6,38.1,76.6,35.6z M64.6,35\n\t\t\tc0.8,0,6.4,0,7.2,0v1.2c-0.8,0-6.4,0-7.2,0C64.6,36,64.6,35.2,64.6,35z\"/>\n\t\t<path class=\"st1\" d=\"M49.9,30.1c-4.7,0-8.5,3.8-8.5,8.5h0c0,3.4,0,5.8,0,8.5c1.7,0,3.4,0,4.8,0c0-0.6,0-2.1,0-3.4\n\t\t\tc2.5,0,5.7,0,7.2,0c0,1.3,0,2.5,0,3.4c1.6,0,3.3,0,4.8,0c0-0.5,0-5.2,0-8.5C58.3,33.9,54.5,30.1,49.9,30.1z M46.3,38.6\n\t\t\tc0-2,1.6-3.6,3.6-3.6c2,0,3.6,1.6,3.6,3.6H46.3z\"/>\n\t\t<path class=\"st1\" d=\"M35.2,36.2c0-1.7,0-5.3,0-6c1.6,0,3.2,0,4.8,0c0,5.5,0,11.2,0,16.9c-1.1,0-3.4,0-4.8,0c0-1.5,0-3.6,0-6\n\t\t\tc-1.8,0-5.1,0-6.9,0c0,2.6,0,4.1,0,6c-1.5,0-3.3,0-4.8,0c0-1.8,0-15.7,0-16.9c0.6,0,4.2,0,4.8,0c0,1.1,0,4.1,0,6\n\t\t\tC30.4,36.2,32.9,36.2,35.2,36.2z\"/>\n\t\t<path class=\"st1\" d=\"M22,35c0-2,0-3.4,0-4.8c-4.2,0-8.3,0-12.2,0c-2.7,0-4.8,2.4-4.8,5.4S7.2,41,9.8,41c2.1,0,6.5,0,7.4,0v1.2\n\t\t\tc-0.7,0-8.2,0-12.2,0c0,1.8,0,3.1,0,4.8h12.2c2.7,0,4.8-2.4,4.8-5.4s-2.2-5.4-4.8-5.4v0c-0.9,0-6.8,0-7.4,0V35\n\t\t\tC10.4,35,21.1,35,22,35z\"/>\n\t</g>\n</g>\n</svg>",
    "palette": [
      "#DDB414",
      "#0250EA"
    ]
  },
  {
    "id": "skywalking",
    "slug": "skywalking",
    "name": "SkyWalking",
    "enName": "SkyWalking",
    "svgFile": "skywalking.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#0068AF",
    "description": "SkyWalking（SkyWalking）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "SkyWalking",
      "SkyWalking",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "skywalking"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .c {\n        fill: #0068af;\n      }\n\n      .c, .d {\n        stroke-width: 0px;\n      }\n\n      .d {\n        fill: #d8d8d8;\n      }\n    </style>\n  </defs>\n  <path class=\"c\" d=\"M32.56,61.9c0,5.8-3.62,12-15.1,12-4.31,0-7.41-.4-10.16-1.03-.57-.11-1.09-.52-1.09-1.15v-4.13c0-.63.52-1.09,1.09-1.09h.11c2.3.29,8.04.57,10.16.57,5.11,0,6.66-1.84,6.66-5.17,0-2.24-1.09-3.39-4.88-5.63l-7.58-4.54c-5.34-3.16-6.78-6.49-6.78-10.51,0-6.32,3.68-10.91,14.36-10.91,3.79,0,9.07.57,11.03,1.03.57.11,1.03.52,1.03,1.09v4.25c0,.57-.4,1.03-.98,1.03h-.11c-3.79-.34-7.58-.57-11.31-.57-4.25,0-6.03,1.49-6.03,4.08,0,1.89.98,3.04,4.71,5.11l6.89,3.85c6.32,3.5,7.98,7.18,7.98,11.71h0Z\"/>\n  <path class=\"c\" d=\"M79.49,42.49c0-.64-.53-1.17-1.17-1.17h-5.52c-.58,0-.98.52-1.04,1.04l-3.63,24.37c-.06.52-.17.81-.29.81s-.29-.23-.4-.81l-4.78-19.36c-.58-2.25-1.27-2.48-3.23-2.48h-3.98c-1.96,0-2.65.23-3.23,2.48l-4.78,19.36c-.12.58-.29.81-.4.81s-.23-.29-.29-.81l-3.63-24.37c-.06-.52-.46-1.04-1.04-1.04h-5.53c-.64,0-1.17.53-1.17,1.17h0v.16l5.22,26.43c.69,3.45,1.61,4.83,5.11,4.83h1.55c3.1,0,4.71-1.49,5.45-4.48l4.54-17.58c.06-.23.06-.29.17-.29,0,0,0,0,0,0,0,0,0,0,0,0,.11,0,.11.06.17.29l4.54,17.58c.75,2.99,2.35,4.48,5.45,4.48h1.55c3.5,0,4.42-1.38,5.11-4.83l5.22-26.43v-.16h0Z\"/>\n  <path class=\"d\" d=\"M67.45,32.32c.85-.19,1.73-.31,2.61-.35,8.84-.46,16.39,6.37,16.86,15.26.16,3.04-.57,6.06-2.03,8.68,6.24-2.22,10.46-8.31,10.1-15.26-.44-8.46-7.64-14.98-16.05-14.54-4.6.24-8.8,2.58-11.48,6.2Z\"/>\n</svg>",
    "palette": [
      "#0068AF",
      "#D8D8D8"
    ]
  },
  {
    "id": "sonarqube",
    "slug": "sonarqube",
    "name": "SonarQube",
    "enName": "SonarQube",
    "svgFile": "sonarqube.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#1B171B",
    "description": "SonarQube（SonarQube）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "SonarQube",
      "SonarQube",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "sonarqube"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .c {\n        fill: #1b171b;\n      }\n\n      .c, .d {\n        stroke-width: 0px;\n      }\n\n      .d {\n        fill: #4e9bcd;\n      }\n    </style>\n  </defs>\n  <path class=\"c\" d=\"M6.68,66.6c1.74,1.09,5.35,2.35,8.15,2.35s4.05-1.01,4.05-2.58-.93-2.33-4.49-3.54c-6.29-2.15-8.71-5.62-8.64-9.29,0-5.75,4.86-10.11,12.38-10.11,3.54,0,6.72.82,8.59,1.76l-1.68,6.64c-1.37-.77-3.98-1.76-6.59-1.76-2.3,0-3.61.94-3.61,2.53,0,1.46,1.19,2.21,4.93,3.54,5.79,2.03,8.22,4.98,8.28,9.54,0,5.75-4.47,9.98-13.2,9.98-3.98,0-7.52-.89-9.84-2.15l1.68-6.9Z\"/>\n  <path class=\"c\" d=\"M59.25,49.92c-5.05-7.55-15.17-9.5-22.6-4.38-7.43,5.13-9.36,15.39-4.31,22.94,4.4,6.57,12.76,9.02,19.94,5.85l6.29,10.38,5-3.45-6.29-10.37c5.54-5.59,6.38-14.4,1.98-20.96ZM52.21,68.77c-5.21,3.59-12.29,2.22-15.83-3.06-3.54-5.29-2.19-12.47,3.02-16.07,5.21-3.59,12.29-2.22,15.83,3.06,3.52,5.29,2.17,12.47-3.02,16.07Z\"/>\n  <path class=\"d\" d=\"M87.04,83.02h-3.86c0-31.53-25.63-57.18-57.14-57.18v-3.92c33.63,0,61,27.41,61,61.09Z\"/>\n  <path class=\"d\" d=\"M89.7,62c-4.63-19.79-20.43-36.3-40.22-42.07l.88-3.13c20.9,6.09,37.57,23.53,42.46,44.45l-3.12.75Z\"/>\n  <path class=\"d\" d=\"M92.67,43.44c-4.77-10.55-12.91-19.77-22.9-25.93l1.33-2.22c10.43,6.42,18.92,16.05,23.9,27.09l-2.33,1.07Z\"/>\n</svg>",
    "palette": [
      "#1B171B",
      "#4E9BCD"
    ],
    "darkSvgFile": "sonarqube_on_dark.svg",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .c {\n        fill: #ccc;\n      }\n\n      .c, .d {\n        stroke-width: 0px;\n      }\n\n      .d {\n        fill: #4e9bcd;\n      }\n    </style>\n  </defs>\n  <path class=\"c\" d=\"M6.68,66.6c1.74,1.09,5.35,2.35,8.15,2.35s4.05-1.01,4.05-2.58-.93-2.33-4.49-3.54c-6.29-2.15-8.71-5.62-8.64-9.29,0-5.75,4.86-10.11,12.38-10.11,3.54,0,6.72.82,8.59,1.76l-1.68,6.64c-1.37-.77-3.98-1.76-6.59-1.76-2.3,0-3.61.94-3.61,2.53,0,1.46,1.19,2.21,4.93,3.54,5.79,2.03,8.22,4.98,8.28,9.54,0,5.75-4.47,9.98-13.2,9.98-3.98,0-7.52-.89-9.84-2.15l1.68-6.9Z\"/>\n  <path class=\"c\" d=\"M59.25,49.92c-5.05-7.55-15.17-9.5-22.6-4.38-7.43,5.13-9.36,15.39-4.31,22.94,4.4,6.57,12.76,9.02,19.94,5.85l6.29,10.38,5-3.45-6.29-10.37c5.54-5.59,6.38-14.4,1.98-20.96ZM52.21,68.77c-5.21,3.59-12.29,2.22-15.83-3.06-3.54-5.29-2.19-12.47,3.02-16.07,5.21-3.59,12.29-2.22,15.83,3.06,3.52,5.29,2.17,12.47-3.02,16.07Z\"/>\n  <path class=\"d\" d=\"M87.04,83.02h-3.86c0-31.53-25.63-57.18-57.14-57.18v-3.92c33.63,0,61,27.41,61,61.09Z\"/>\n  <path class=\"d\" d=\"M89.7,62c-4.63-19.79-20.43-36.3-40.22-42.07l.88-3.13c20.9,6.09,37.57,23.53,42.46,44.45l-3.12.75Z\"/>\n  <path class=\"d\" d=\"M92.67,43.44c-4.77-10.55-12.91-19.77-22.9-25.93l1.33-2.22c10.43,6.42,18.92,16.05,23.9,27.09l-2.33,1.07Z\"/>\n</svg>"
  },
  {
    "id": "sonarqube_on_dark",
    "slug": "sonarqube_on_dark",
    "name": "SonarQube（暗色模式）",
    "enName": "Sonarqube_on_dark",
    "svgFile": "sonarqube_on_dark.svg",
    "darkSvgFile": "sonarqube_on_dark.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#CCCCCC",
    "description": "SonarQube（暗色模式）（Sonarqube_on_dark）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "SonarQube（暗色模式）",
      "Sonarqube_on_dark",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "sonarqube_on_dark"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .c {\n        fill: #ccc;\n      }\n\n      .c, .d {\n        stroke-width: 0px;\n      }\n\n      .d {\n        fill: #4e9bcd;\n      }\n    </style>\n  </defs>\n  <path class=\"c\" d=\"M6.68,66.6c1.74,1.09,5.35,2.35,8.15,2.35s4.05-1.01,4.05-2.58-.93-2.33-4.49-3.54c-6.29-2.15-8.71-5.62-8.64-9.29,0-5.75,4.86-10.11,12.38-10.11,3.54,0,6.72.82,8.59,1.76l-1.68,6.64c-1.37-.77-3.98-1.76-6.59-1.76-2.3,0-3.61.94-3.61,2.53,0,1.46,1.19,2.21,4.93,3.54,5.79,2.03,8.22,4.98,8.28,9.54,0,5.75-4.47,9.98-13.2,9.98-3.98,0-7.52-.89-9.84-2.15l1.68-6.9Z\"/>\n  <path class=\"c\" d=\"M59.25,49.92c-5.05-7.55-15.17-9.5-22.6-4.38-7.43,5.13-9.36,15.39-4.31,22.94,4.4,6.57,12.76,9.02,19.94,5.85l6.29,10.38,5-3.45-6.29-10.37c5.54-5.59,6.38-14.4,1.98-20.96ZM52.21,68.77c-5.21,3.59-12.29,2.22-15.83-3.06-3.54-5.29-2.19-12.47,3.02-16.07,5.21-3.59,12.29-2.22,15.83,3.06,3.52,5.29,2.17,12.47-3.02,16.07Z\"/>\n  <path class=\"d\" d=\"M87.04,83.02h-3.86c0-31.53-25.63-57.18-57.14-57.18v-3.92c33.63,0,61,27.41,61,61.09Z\"/>\n  <path class=\"d\" d=\"M89.7,62c-4.63-19.79-20.43-36.3-40.22-42.07l.88-3.13c20.9,6.09,37.57,23.53,42.46,44.45l-3.12.75Z\"/>\n  <path class=\"d\" d=\"M92.67,43.44c-4.77-10.55-12.91-19.77-22.9-25.93l1.33-2.22c10.43,6.42,18.92,16.05,23.9,27.09l-2.33,1.07Z\"/>\n</svg>",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <style>\n      .c {\n        fill: #ccc;\n      }\n\n      .c, .d {\n        stroke-width: 0px;\n      }\n\n      .d {\n        fill: #4e9bcd;\n      }\n    </style>\n  </defs>\n  <path class=\"c\" d=\"M6.68,66.6c1.74,1.09,5.35,2.35,8.15,2.35s4.05-1.01,4.05-2.58-.93-2.33-4.49-3.54c-6.29-2.15-8.71-5.62-8.64-9.29,0-5.75,4.86-10.11,12.38-10.11,3.54,0,6.72.82,8.59,1.76l-1.68,6.64c-1.37-.77-3.98-1.76-6.59-1.76-2.3,0-3.61.94-3.61,2.53,0,1.46,1.19,2.21,4.93,3.54,5.79,2.03,8.22,4.98,8.28,9.54,0,5.75-4.47,9.98-13.2,9.98-3.98,0-7.52-.89-9.84-2.15l1.68-6.9Z\"/>\n  <path class=\"c\" d=\"M59.25,49.92c-5.05-7.55-15.17-9.5-22.6-4.38-7.43,5.13-9.36,15.39-4.31,22.94,4.4,6.57,12.76,9.02,19.94,5.85l6.29,10.38,5-3.45-6.29-10.37c5.54-5.59,6.38-14.4,1.98-20.96ZM52.21,68.77c-5.21,3.59-12.29,2.22-15.83-3.06-3.54-5.29-2.19-12.47,3.02-16.07,5.21-3.59,12.29-2.22,15.83,3.06,3.52,5.29,2.17,12.47-3.02,16.07Z\"/>\n  <path class=\"d\" d=\"M87.04,83.02h-3.86c0-31.53-25.63-57.18-57.14-57.18v-3.92c33.63,0,61,27.41,61,61.09Z\"/>\n  <path class=\"d\" d=\"M89.7,62c-4.63-19.79-20.43-36.3-40.22-42.07l.88-3.13c20.9,6.09,37.57,23.53,42.46,44.45l-3.12.75Z\"/>\n  <path class=\"d\" d=\"M92.67,43.44c-4.77-10.55-12.91-19.77-22.9-25.93l1.33-2.22c10.43,6.42,18.92,16.05,23.9,27.09l-2.33,1.07Z\"/>\n</svg>",
    "palette": [
      "#CCCCCC",
      "#4E9BCD"
    ]
  },
  {
    "id": "spring",
    "slug": "spring",
    "name": "Spring",
    "enName": "Spring",
    "svgFile": "spring.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#6DB33F",
    "description": "Spring（Spring）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Spring",
      "Spring",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "spring"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#77BC1F;}\n</style>\n<g id=\"spring\">\n\t<path class=\"st0\" d=\"M86.8,9.7c-1.3,3-2.9,5.9-4.8,8.5C73.6,9.8,62.1,5,50.1,5C25.4,5,5,25.4,5,50.2c0,12.4,5.1,24.2,14,32.7\n\t\tl1.7,1.5C28.8,91.2,39.1,95,49.8,95c23.5,0,43.3-18.4,45-41.9C96,41.5,92.6,27,86.8,9.7L86.8,9.7z M25.4,83.2\n\t\tc-0.7,0.9-1.8,1.4-3,1.4c-2.1,0-3.9-1.7-3.9-3.9c0-2.1,1.7-3.9,3.9-3.9c0.9,0,1.7,0.3,2.4,0.9C26.5,79.1,26.8,81.5,25.4,83.2\n\t\tL25.4,83.2z M86.6,69.6c-11.1,14.8-34.9,9.8-50.1,10.6c0,0-2.7,0.2-5.4,0.6c0,0,1-0.4,2.3-0.9c10.7-3.7,15.8-4.5,22.3-7.8\n\t\tC67.9,65.8,80,52.2,82.5,38c-4.7,13.7-18.8,25.4-31.7,30.1c-8.8,3.3-24.8,6.4-24.8,6.4l-0.6-0.3C14.6,69,14.3,45.4,34,37.8\n\t\tc8.6-3.3,16.9-1.5,26.2-3.7c10-2.4,21.5-9.8,26.2-19.6C91.7,30.1,98,54.5,86.6,69.6L86.6,69.6z\"/>\n</g>\n</svg>",
    "palette": [
      "#6DB33F",
      "#77BC1F"
    ]
  },
  {
    "id": "stackoverflow",
    "slug": "stackoverflow",
    "name": "Stack Overflow",
    "enName": "Stack Overflow",
    "svgFile": "stackoverflow.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#BCBBBB",
    "description": "Stack Overflow（Stack Overflow）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Stack Overflow",
      "Stack Overflow",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "stackoverflow"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#BCBBBB;}\n\t.st1{fill:#F48024;}\n</style>\n<g>\n\t<path class=\"st0\" d=\"M75.2,85.3V63.4H85V95H12V63.4h9.7v21.9\"/>\n\t<path class=\"st1\" d=\"M68.2,68.2l1.7-7.2l-39.2-8.1L29,60.9L68.2,68.2z M34.1,42l36.5,17l3.4-7.3l-36.5-17L34.1,42z M44.4,24\n\t\tl30.9,25.8l5.1-6.1L49.5,17.9C49.5,17.9,44.4,24,44.4,24z M64.3,5l-6.6,4.9l24.1,32.4l6.6-4.9L64.3,5z M29,78h38.9v-7.3H29V78z\"/>\n</g>\n</svg>",
    "palette": [
      "#BCBBBB",
      "#F48024"
    ]
  },
  {
    "id": "starrocks",
    "slug": "starrocks",
    "name": "StarRocks",
    "enName": "StarRocks",
    "svgFile": "starrocks.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#01808F",
    "description": "StarRocks（StarRocks）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "StarRocks",
      "StarRocks",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "starrocks"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#01808F;}\n\t.st1{fill:#FEBD02;}\n</style>\n<g id=\"starrocks\">\n\t<g>\n\t\t<path class=\"st0\" d=\"M11.8,26.4c-0.1,2.2,0.9,3.4,2.3,4.5c9,7.4,18,14.8,27,22.2c2.5,2.1,2.7,3.5,1,6.2\n\t\t\tc-4.4,6.7-8.8,13.4-13.2,20.1c-1.7,2.5-3.2,2.9-5.9,1.4c-2.8-1.6-5.6-3.2-8.4-4.8c-3.2-1.8-4.8-4.6-4.8-8.3c0-11.8,0-23.6,0-35.5\n\t\t\tC9.8,30.2,10.3,28.4,11.8,26.4z\"/>\n\t\t<path class=\"st0\" d=\"M87.9,73.8c0.6-2.3-0.5-3.5-1.9-4.6c-9-7.4-17.9-14.7-26.8-22.1c-2.9-2.4-3.1-3.6-1.1-6.7\n\t\t\tc4.3-6.6,8.7-13.2,13-19.8c1.7-2.6,3.3-2.9,6-1.4c2.8,1.6,5.6,3.2,8.3,4.8c3.2,1.8,4.7,4.5,4.7,8.2c0,11.9,0,23.7,0,35.6\n\t\t\tC90.2,69.9,89.6,71.9,87.9,73.8z\"/>\n\t\t<path class=\"st0\" d=\"M67.1,56.8c0.6,0.4,17.3,14.1,17.5,14.3c2.4,2.2,2.2,4.1-0.6,5.8C76.8,81,57.3,92.1,54.8,93.6\n\t\t\tc-3.2,1.9-6.4,1.9-9.6,0c-4.6-2.7-9.2-5.3-13.8-8c-2.2-1.3-2.2-2.7,0-3.9C42.3,75.5,53.1,69.2,64,63\n\t\t\tC66.5,61.6,68.2,60.1,67.1,56.8z\"/>\n\t\t<path class=\"st1\" d=\"M32.9,43.2c-0.6-0.4-17.3-14.1-17.5-14.3c-2.4-2.2-2.2-4.1,0.6-5.8C23.2,19,42.7,7.9,45.2,6.4\n\t\t\tc3.2-1.9,6.4-1.9,9.6,0c4.6,2.7,9.2,5.3,13.8,8c2.2,1.3,2.2,2.7,0,3.9C57.7,24.5,46.9,30.8,36,37C33.5,38.4,31.8,39.9,32.9,43.2z\"\n\t\t\t/>\n\t</g>\n</g>\n</svg>",
    "palette": [
      "#01808F",
      "#FEBD02"
    ]
  },
  {
    "id": "swift",
    "slug": "swift",
    "name": "Swift",
    "enName": "Swift",
    "svgFile": "swift.svg",
    "category": "dev",
    "categoryName": "编程语言与开发",
    "brandColor": "#F05138",
    "description": "Swift（Swift）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Swift",
      "Swift",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "编程语言与开发",
      "swift"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#F05138;}\n</style>\n<g id=\"swift\">\n\t<path class=\"st0\" d=\"M87.5,66.4C87.5,66.4,87.5,66.4,87.5,66.4c0.1-0.5,0.3-0.9,0.4-1.4c4.9-19.7-7.1-43-27.6-55.3\n\t\tc9,12.1,12.9,26.8,9.4,39.7c-0.3,1.1-0.7,2.2-1.1,3.3c-0.5-0.3-1-0.6-1.8-1.1c0,0-20.3-12.6-42.4-34.8\n\t\tc-0.6-0.6,11.7,17.6,25.7,32.4c-6.6-3.7-25-17.1-36.6-27.7c1.4,2.4,3.1,4.7,5,6.9C28.3,40.8,41,56,56.1,67.7\n\t\tc-10.7,6.5-25.7,7-40.7,0C11.7,66,8.2,63.9,5,61.5c6.3,10.2,16.1,18.9,28,24c14.2,6.1,28.3,5.7,38.8,0.1l0,0c0,0,0.1-0.1,0.2-0.1\n\t\tc0.4-0.2,0.9-0.5,1.3-0.7c5-2.6,15-5.3,20.4,5.1C95,92.5,97.7,79,87.5,66.4z\"/>\n</g>\n</svg>",
    "palette": [
      "#F05138"
    ]
  },
  {
    "id": "taobao",
    "slug": "taobao",
    "name": "淘宝",
    "enName": "Taobao",
    "svgFile": "taobao.svg",
    "category": "platform",
    "categoryName": "主流互联网平台",
    "brandColor": "#FF5000",
    "description": "淘宝（Taobao）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "淘宝",
      "Taobao",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "主流互联网平台",
      "taobao"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#FF421A;}\n</style>\n<g id=\"taobao\">\n\t<path class=\"st0\" d=\"M20.7,34.2c-4.5,0-8.2-3.4-8.2-7.5c0-4.1,3.7-7.5,8.2-7.5c4.5,0,8.2,3.4,8.2,7.5\n\t\tC28.9,30.8,25.2,34.2,20.7,34.2L20.7,34.2z M93.6,68.3c-1.5,11.2-7.1,12.8-14.6,13c-5.5,0.1-10.9,0-16.4,0\n\t\tc-0.1-1.6-0.3-3.2-0.4-4.9c3.4,0,6.8,0.1,10.2,0c6.9-0.3,10-2.9,10.2-11L83,49.6c0.2-8.7,0.8-18.1-8.4-19.9\n\t\tc-6.7-1.3-13.6,0.5-20.4,0.8c-1.4,0.2-2.7,0.5-4,0.9l5.3,4l-4.3,4.1h26.9v5.3h-16v6.1h16v4.5h-16v10.5c2.5-0.6,5-1.2,7.5-1.6\n\t\tc-0.9-1.4-1.8-2.7-2.7-4.1c2.1-0.8,4.1-1.6,6.2-2.4c4.9,3,6.8,7,5.8,12.2c-1.9,1.6-3.8,3.2-5.8,4.9c-1-1.8-2.1-3.5-3.1-5.3\n\t\tc-29.4,10.6-41.7,7-36.8-10.6H44c0,7.2,1.4,8.3,5.3,8.5c0.1,0,0.3,0,0.4,0V55.3h-16v-4.5h16v-6.1h-3.1v-1L40,50l-5.8-2.8L45.4,33\n\t\tc-4.8,2-8.7,5-11.5,8.8c-0.4,0.9-0.9,1.9-1.3,2.8c-2.8-2-5.6-4.1-8.4-6.1c4.6-6.9,9.2-13.8,13.7-20.7c3.8,1.2,7.7,2.4,11.5,3.7\n\t\tc-0.9,2-1.8,4.1-2.7,6.1c18.2-8,46.4-8.9,47.9,9.3C95.5,48.7,95,58.5,93.6,68.3L93.6,68.3z M26.3,63.8c-3.9,7.3-5.6,12.8-8.4,18.3\n\t\tC13.6,79,9.3,75.8,5,72.7c4.7-3.7,10.1-6.7,14.2-11c7.5-7.9-0.9-13.9-10.6-19.1c1.9-2.2,3.8-4.3,5.8-6.5\n\t\tC30.1,45.4,31.9,53.3,26.3,63.8L26.3,63.8z\"/>\n</g>\n</svg>",
    "palette": [
      "#FF5000",
      "#FF421A"
    ]
  },
  {
    "id": "teamcity",
    "slug": "teamcity",
    "name": "TeamCity",
    "enName": "TeamCity",
    "svgFile": "teamcity.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#0CB0F2",
    "description": "TeamCity（TeamCity）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "TeamCity",
      "TeamCity",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "teamcity"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <defs>\n    <style>\n      .g {\n        fill: url(#c);\n      }\n\n      .g, .h, .i, .j, .k, .l {\n        stroke-width: 0px;\n      }\n\n      .h {\n        fill: #000;\n      }\n\n      .i {\n        fill: url(#e);\n      }\n\n      .j {\n        fill: url(#b);\n      }\n\n      .k {\n        fill: url(#d);\n      }\n\n      .l {\n        fill: #fff;\n      }\n    </style>\n    <linearGradient id=\"b\" data-name=\"2\" x1=\"7.3\" y1=\"724.72\" x2=\"56.6\" y2=\"724.72\" gradientTransform=\"translate(0 770) scale(1 -1)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\"0\" stop-color=\"#905cfb\"/>\n      <stop offset=\".07\" stop-color=\"#776cf9\"/>\n      <stop offset=\".17\" stop-color=\"#5681f7\"/>\n      <stop offset=\".29\" stop-color=\"#3b92f5\"/>\n      <stop offset=\".41\" stop-color=\"#269ff4\"/>\n      <stop offset=\".55\" stop-color=\"#17a9f3\"/>\n      <stop offset=\".71\" stop-color=\"#0faef2\"/>\n      <stop offset=\".97\" stop-color=\"#0cb0f2\"/>\n    </linearGradient>\n    <linearGradient id=\"c\" data-name=\"2\" x1=\"11.87\" y1=\"752.52\" x2=\"94.01\" y2=\"708.57\" xlink:href=\"#b\"/>\n    <linearGradient id=\"d\" data-name=\"3\" x1=\"-19.79\" y1=\"673.9\" x2=\"76.94\" y2=\"722.26\" gradientTransform=\"translate(0 770) scale(1 -1)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\"0\" stop-color=\"#3bea62\"/>\n      <stop offset=\".12\" stop-color=\"#31de80\"/>\n      <stop offset=\".3\" stop-color=\"#24cea8\"/>\n      <stop offset=\".48\" stop-color=\"#1ac1c9\"/>\n      <stop offset=\".66\" stop-color=\"#12b7df\"/>\n      <stop offset=\".82\" stop-color=\"#0eb2ed\"/>\n      <stop offset=\".97\" stop-color=\"#0cb0f2\"/>\n    </linearGradient>\n    <linearGradient id=\"e\" data-name=\"4\" x1=\"55.04\" y1=\"757.38\" x2=\"11.96\" y2=\"665.28\" gradientTransform=\"translate(0 770) scale(1 -1)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\"0\" stop-color=\"#3bea62\"/>\n      <stop offset=\".09\" stop-color=\"#2fdb87\"/>\n      <stop offset=\".2\" stop-color=\"#24cea8\"/>\n      <stop offset=\".31\" stop-color=\"#1bc3c3\"/>\n      <stop offset=\".43\" stop-color=\"#14bad8\"/>\n      <stop offset=\".56\" stop-color=\"#10b5e7\"/>\n      <stop offset=\".72\" stop-color=\"#0db1ef\"/>\n      <stop offset=\".97\" stop-color=\"#0cb0f2\"/>\n    </linearGradient>\n  </defs>\n  <g>\n    <path class=\"j\" d=\"M56.03,66.67l-7.84-43.7c-.51-3.08-1.54-6.17-3.47-9.12-2.57-4.11-6.68-6.94-11.31-8.1C15.16,1.39,1.67,19.64,9.64,35.83h0l19.02,40.74c.51,1.29,1.29,2.57,2.18,3.73,1.54,2.06,3.6,3.6,6.04,4.37,12.34,3.86,22.23-7.07,19.15-17.99Z\"/>\n    <path class=\"g\" d=\"M91.63,39.17c-1.8-2.83-4.37-5.01-7.33-6.3L37.78,7.3h0c-1.29-.64-2.7-1.29-4.24-1.67C13.62,1-.64,22.85,12.08,39.81c1.93,2.57,4.63,4.63,7.71,5.78l46.91,21.08c1.03.64,2.06,1.03,3.21,1.41,17.99,5.65,31.61-13.37,21.72-28.92Z\"/>\n    <path class=\"k\" d=\"M91.63,39.17c-2.31-3.6-5.91-6.17-10.15-7.2-4.5-1.03-8.74-.64-12.34.9l-49.48,18.63s-.26.13-.77.51C6.17,57.04-.13,73.61,10.15,87.36c2.31,3.08,5.53,5.4,9.12,6.43,6.81,2.06,12.98,1.29,17.99-1.41h.13l48.32-25.83.13-.13c8.48-4.88,12.47-16.84,5.78-27.25Z\"/>\n    <path class=\"i\" d=\"M69.65,21.56c1.54-3.47,1.41-7.71-1.16-11.57-1.41-2.31-3.73-3.86-6.3-4.5-5.78-1.41-10.67,1.29-12.98,5.4L9.51,59.09v.13c-5.65,7.45-6.55,18.51.64,28.14,2.31,3.08,5.53,5.4,9.12,6.43,13.49,4.24,24.8-3.21,28.4-13.88l21.98-58.35Z\"/>\n  </g>\n  <g>\n    <rect class=\"h\" x=\"22.23\" y=\"22.34\" width=\"55.52\" height=\"55.52\"/>\n    <rect class=\"l\" x=\"27.5\" y=\"67.44\" width=\"20.82\" height=\"3.47\"/>\n    <polygon class=\"l\" points=\"34.44 34.29 27.5 34.29 27.5 29.66 46.52 29.66 46.52 34.29 39.45 34.29 39.45 52.67 34.44 52.67 34.44 34.29\"/>\n    <path class=\"l\" d=\"M46.78,41.23h0c0-6.55,4.88-11.95,11.95-11.95,4.37,0,6.94,1.41,9.12,3.6l-3.21,3.73c-1.8-1.67-3.6-2.57-5.91-2.57-3.86,0-6.68,3.21-6.68,7.2v-.13c0,3.98,2.7,7.2,6.68,7.2,2.57,0,4.24-1.03,6.04-2.7l3.21,3.21c-2.31,2.57-5.01,4.11-9.38,4.11-6.81.13-11.82-5.14-11.82-11.69\"/>\n  </g>\n</svg>",
    "palette": [
      "#0CB0F2",
      "#3BEA62",
      "#24CEA8",
      "#905CFB"
    ]
  },
  {
    "id": "tingfm",
    "slug": "tingfm",
    "name": "TingFM",
    "enName": "TingFM",
    "svgFile": "tingfm.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#FE3E3E",
    "description": "TingFM（TingFM）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "TingFM",
      "TingFM",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "tingfm"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#FE3E3E;}\n</style>\n<g id=\"tingfm\">\n\t<path class=\"st0\" d=\"M92.5,35.7C87.6,22,76.1,10.5,62,6.6h0c-2.7-0.7-5.4,1.3-5.4,4.1l0,28.1c-0.7,0-2,0-3.7,0\n\t\tc-2.2,0-4.4,0.1-6.5,0.5c-3.7,0.8-6.5,2.9-8.8,5.9c-3.3,4.4-3.5,12.2,2.4,15.5c4,2.2,7.9,2.6,13,1.4c7.1-1.8,12.1-10,12.1-15.9\n\t\tv-9.1V24.4c0-3.5,4.1-5.5,6.8-3.3C80.7,28,86.5,39,86.5,50c0,21-17.9,38-39.2,36.5c-18-1.3-32.5-15.9-33.8-33.9\n\t\tc-1.2-17.5,10-33,26.3-37.7c2.1-0.6,3.4-2.7,3-4.8v0c-0.4-2.5-2.9-4-5.4-3.3C17.4,12.5,3.6,31.6,5.1,53.2\n\t\tc1.5,22.1,19.4,40,41.5,41.7C72.9,96.8,95,75.9,95,50C95,44.8,94.1,40,92.5,35.7z\"/>\n</g>\n</svg>",
    "palette": [
      "#FE3E3E"
    ]
  },
  {
    "id": "tomcat",
    "slug": "tomcat",
    "name": "Tomcat",
    "enName": "Tomcat",
    "svgFile": "tomcat.svg",
    "category": "cloud",
    "categoryName": "云原生与基础设施",
    "brandColor": "#F8DC75",
    "description": "Tomcat（Tomcat）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Tomcat",
      "Tomcat",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "云原生与基础设施",
      "tomcat"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#D1A41A;}\n\t.st1{fill:#FFDC76;}\n</style>\n<g id=\"tomcat\">\n\t<path class=\"st0\" d=\"M20.6,60.1c1.1,1.3,2.2,2.6,3.4,3.8c-3.6,1.1-6,3.1-7.5,4.9c-2.4,2.8-3.6,6.6-3.3,9.8H6.9\n\t\tC8.1,75.9,13.1,68,20.6,60.1 M93.3,80.4h-7.6c-17.5-9.1-32.9-15.6-49.2-17c0-2.3,0.4-4.8,1.2-7.7l-1.5-0.4c-0.8,2.9-1.2,5.6-1.3,8\n\t\tc-1.7-0.1-3.4-0.2-5.1-0.2c-1.5,0-2.8,0.1-4,0.4c-1.6-1.6-2.9-3.1-4.1-4.5c7.5-7.8,19.9-14.9,30.7-17.6c3,10.1,9.6,17,17.5,21.7\n\t\tc0.6-0.3,1.2-0.7,1.7-1l13.8,14.9l0.6-0.1c3.8-0.3,5.9,1.7,6.5,2.4C92.9,79.6,93.2,80,93.3,80.4\"/>\n\t<path class=\"st1\" d=\"M86.6,30.6c0.3,13.7-6.7,24.7-16.5,30.3c-16.6-8.3-19.8-29.3-16.9-40.6c0.8,4.3,2.2,7,5.3,8.3\n\t\tc6.8-1.9,16.1-2.1,22.9-0.2c2.9-2.1,4-5.2,4.6-8C86.7,23.6,86.6,30.6,86.6,30.6\"/>\n\t<path d=\"M64.1,32.4c0.6,0,1,0.2,1.3,0.7c0.7,1.2,0.6,3.5,0,5.9h-4.6v1h4.3c-0.5,1.7-1.1,3.3-1.9,4.6l-0.2,0.4l5.8,3.6l-3.2,2.1\n\t\tl0.6,0.8l3.6-2.4l3.9,2.6l0.5-0.9l-3.6-2.2c0,0,5.4-3.5,5.7-3.7l0,0l0,0c-1.2-1.8-1.6-3.3-1.1-5h0.4l4.4,0l0-1h-4.4\n\t\tc0.8-1.9,1.9-3.6,6-3.6v-1c-3.7,0-6,1.5-7.1,4.6h-8.1c0.6-2.5,0.7-5-0.2-6.4c-0.5-0.8-1.2-1.2-2.1-1.2c-3.3,0-4.7,3.4-4.7,3.6\n\t\tl0.9,0.4C60.4,35.2,61.5,32.4,64.1,32.4L64.1,32.4z M69.7,48.1l-4.3-2.7l8.3,0L69.7,48.1L69.7,48.1z M74.2,40.1\n\t\tc-0.4,1.1-0.2,2.9,0.7,4.3H64.6c0.6-1.3,1.2-2.8,1.6-4.3H74.2z\"/>\n\t<path d=\"M60.4,35.3L60.4,35.3L60.4,35.3L60.4,35.3\"/>\n\t<path d=\"M93.7,78.1c-1.7-1.9-5.1-2.8-7.9-2.8C84,73.2,74.6,63.2,72.7,61.2c4-2.8,7.4-6.5,10-10.6h5.2v-1.1h-4.6\n\t\tc0.3-0.5,0.6-1,0.8-1.6h3.7v-1.1h-3.2c2.4-5.1,3.7-11,3.5-17.4l0,0c0-1.8-0.6-9.2-1.6-11.2c-2.7,1-7.7,4.4-8.8,7.8\n\t\tc-5.4-0.8-11.4-0.7-16.7,0.2c-0.9-3.7-5.3-6.5-8.7-8.1c-1.4,2.4-2,7.9-1.9,11.9l0,0c0.1,3.6,0.6,6.8,1.4,9.8\n\t\tc-11.6,2.9-24.2,10.5-31.3,17.8c-3.3-4.5-4.6-8.1-5-10.9c-0.5-3.5,0.3-6.7,2.4-9.3c3.3-4,7.9-4.3,12.6-3.5c-0.1,0.7,0,1.5,0.3,1.9\n\t\tc1.3,1.9,8,2.5,12,0.7c-3-4.2-9-6.2-10.7-5.4c-0.6,0.3-1,0.8-1.3,1.3c-1.6-0.3-3.3-0.5-4.5-0.5c-4.2,0-7.4,1.5-9.8,4.5\n\t\tc-2.4,2.9-3.3,6.6-2.8,10.5c0.5,3.7,2.4,7.7,5.5,11.8c-0.5,0.5-1,1.1-1.5,1.6C10.5,68.8,5,77.9,5,79.4v0.8h10l-0.2-0.9\n\t\tc-0.6-3,0.6-6.7,2.9-9.5c1.4-1.7,3.8-3.7,7.6-4.7c3.3,3.3,7.6,6.7,12.3,10.1H45v-0.8c0-0.9-0.4-1.6-1.2-2.2c-1.2-0.8-3-0.9-4.6-0.3\n\t\tc-1.6-1.8-2.5-4.1-2.7-7c16.1,1.4,31.5,7.9,48.8,17h9.5l0.1-0.6C95.1,80.4,94.7,79.2,93.7,78.1L93.7,78.1z M53.1,20.3\n\t\tc0.8,4.3,2.2,7,5.3,8.3c2.7-0.8,5.9-1.3,9.2-1.5l2.7,5.9l1.7-6c3.3,0.1,6.5,0.5,9.3,1.3c2.9-2.1,4-5.2,4.6-8\n\t\tc0.8,3.2,0.7,10.2,0.7,10.2c0.1,2.6-0.2,5.1-0.6,7.5l-3.1,1.3l2.7,0.4c-0.2,0.9-0.5,1.8-0.7,2.7l-2.6,0.8l2.1,0.8\n\t\tc-0.4,0.9-0.7,1.9-1.2,2.8h-4.3v1.1h3.8c-0.3,0.5-0.6,1.1-0.9,1.6h-2.9v1.1H81c-2.8,4.3-6.6,7.8-10.9,10.3\n\t\tc-5-2.5-8.8-6.1-11.5-10.3h1.7v-1.1h-2.4c-0.3-0.5-0.6-1-0.9-1.6h3.3v-1.1h-3.8c-0.7-1.3-1.2-2.7-1.7-4.1l2-0.5l-2.5-1\n\t\tc-0.2-0.8-0.5-1.6-0.7-2.4l3.8-0.3l-4.3-2.3C51.8,30.3,52,24.6,53.1,20.3L53.1,20.3z M16.5,68.8c-2.4,2.8-3.6,6.6-3.3,9.8H6.9\n\t\tC8.1,75.9,13.1,68,20.6,60c1,1.3,2.2,2.5,3.4,3.8C20.3,65,18,67,16.5,68.8z M85.7,80.3c-17.5-9.1-32.9-15.6-49.2-17\n\t\tc0-2.3,0.4-4.8,1.2-7.7l-1.5-0.4c-0.8,2.9-1.2,5.6-1.3,8c-1.7-0.1-3.4-0.2-5.1-0.2c-1.5,0-2.8,0.1-4,0.4c-1.6-1.6-2.9-3.1-4.1-4.5\n\t\tc2-2.1,4.4-4.2,7.1-6.1l3.6,2.5L31.2,51c1.1-0.8,2.3-1.5,3.4-2.2l5.4,2.7l-2.5-4.4c0.7-0.4,1.5-0.8,2.2-1.2l7.5,5.1l-2.5-7.3\n\t\tc2.6-1,5.1-1.9,7.6-2.5c0.6,1.9,1.3,3.7,2.1,5.5h-3.4v1.1h4c0.3,0.5,0.6,1.1,0.9,1.6h-4.9v1.1h5.6c3.4,5.3,8,9.3,13.2,12.4\n\t\tc0.6-0.3,1.2-0.7,1.7-1l1.4,1.5l-2.3,3.5l3.9-1.8l2.3,2.4L73,70.5l5.3-1.4l7.1,7.7l0.6-0.1c3.8-0.3,5.9,1.7,6.5,2.4\n\t\tc0.4,0.5,0.7,0.9,0.8,1.2L85.7,80.3L85.7,80.3z\"/>\n</g>\n</svg>",
    "palette": [
      "#F8DC75",
      "#D1A41A",
      "#FFDC76"
    ]
  },
  {
    "id": "v2ex",
    "slug": "v2ex",
    "name": "V2EX",
    "enName": "V2EX",
    "svgFile": "v2ex.svg",
    "category": "platform",
    "categoryName": "主流互联网平台",
    "brandColor": "#333344",
    "description": "V2EX（V2EX）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "V2EX",
      "V2EX",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "主流互联网平台",
      "v2ex"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<g id=\"v2ex\">\n\t<path d=\"M57.2,11.5H8.3C6.5,11.5,5,13,5,14.8v22.4h45.9c1,0,1.9,0.4,2.5,1.1L64,49.4c0.2,0.2,0.2,0.6,0,0.9L53.4,61.6\n\t\tc-0.7,0.7-1.4,1.3-2.3,1.3H5v22.4c0,1.8,1.5,3.2,3.3,3.2h48.9c1.1,0,2.1-0.4,2.9-1.2l33-32.8c1.2-1.2,1.9-2.9,1.9-4.6\n\t\tc0-1.7-0.7-3.4-1.9-4.6L60,12.7C59.3,11.9,58.2,11.5,57.2,11.5z\"/>\n</g>\n</svg>",
    "palette": [
      "#333344"
    ],
    "darkSvgFile": "v2ex_on_dark.svg",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#CCCCCC;}\n</style>\n<g id=\"v2ex_on_dark\">\n\t<path class=\"st0\" d=\"M57.2,11.5H8.3C6.5,11.5,5,13,5,14.8v22.4h45.9c1,0,1.9,0.4,2.5,1.1L64,49.4c0.2,0.2,0.2,0.6,0,0.9L53.4,61.6\n\t\tc-0.7,0.7-1.4,1.3-2.3,1.3H5v22.4c0,1.8,1.5,3.2,3.3,3.2h48.9c1.1,0,2.1-0.4,2.9-1.2l33-32.8c1.2-1.2,1.9-2.9,1.9-4.6\n\t\tc0-1.7-0.7-3.4-1.9-4.6L60,12.7C59.3,11.9,58.2,11.5,57.2,11.5z\"/>\n</g>\n</svg>"
  },
  {
    "id": "v2ex_on_dark",
    "slug": "v2ex_on_dark",
    "name": "V2EX（暗色模式）",
    "enName": "V2ex_on_dark",
    "svgFile": "v2ex_on_dark.svg",
    "darkSvgFile": "v2ex_on_dark.svg",
    "category": "platform",
    "categoryName": "主流互联网平台",
    "brandColor": "#CCCCCC",
    "description": "V2EX（暗色模式）（V2ex_on_dark）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "V2EX（暗色模式）",
      "V2ex_on_dark",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "主流互联网平台",
      "v2ex_on_dark"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#CCCCCC;}\n</style>\n<g id=\"v2ex_on_dark\">\n\t<path class=\"st0\" d=\"M57.2,11.5H8.3C6.5,11.5,5,13,5,14.8v22.4h45.9c1,0,1.9,0.4,2.5,1.1L64,49.4c0.2,0.2,0.2,0.6,0,0.9L53.4,61.6\n\t\tc-0.7,0.7-1.4,1.3-2.3,1.3H5v22.4c0,1.8,1.5,3.2,3.3,3.2h48.9c1.1,0,2.1-0.4,2.9-1.2l33-32.8c1.2-1.2,1.9-2.9,1.9-4.6\n\t\tc0-1.7-0.7-3.4-1.9-4.6L60,12.7C59.3,11.9,58.2,11.5,57.2,11.5z\"/>\n</g>\n</svg>",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#CCCCCC;}\n</style>\n<g id=\"v2ex_on_dark\">\n\t<path class=\"st0\" d=\"M57.2,11.5H8.3C6.5,11.5,5,13,5,14.8v22.4h45.9c1,0,1.9,0.4,2.5,1.1L64,49.4c0.2,0.2,0.2,0.6,0,0.9L53.4,61.6\n\t\tc-0.7,0.7-1.4,1.3-2.3,1.3H5v22.4c0,1.8,1.5,3.2,3.3,3.2h48.9c1.1,0,2.1-0.4,2.9-1.2l33-32.8c1.2-1.2,1.9-2.9,1.9-4.6\n\t\tc0-1.7-0.7-3.4-1.9-4.6L60,12.7C59.3,11.9,58.2,11.5,57.2,11.5z\"/>\n</g>\n</svg>",
    "palette": [
      "#CCCCCC"
    ]
  },
  {
    "id": "vue",
    "slug": "vue",
    "name": "Vue",
    "enName": "Vue",
    "svgFile": "vue.svg",
    "category": "dev",
    "categoryName": "编程语言与开发",
    "brandColor": "#42B883",
    "description": "Vue（Vue）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Vue",
      "Vue",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "编程语言与开发",
      "vue"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#41B883;}\n\t.st1{fill:#35495E;}\n</style>\n<g id=\"vue\">\n\t<path class=\"st0\" d=\"M77,11.2h18L50,88.8L5,11.2h34.4l10.6,18l10.4-18H77z\"/>\n\t<path class=\"st1\" d=\"M22.8,11.2L50,58l27-46.8H60.4L50,29.2l-10.6-18H22.8z\"/>\n</g>\n</svg>",
    "palette": [
      "#42B883",
      "#41B883",
      "#35495E"
    ]
  },
  {
    "id": "w3school",
    "slug": "w3school",
    "name": "W3School",
    "enName": "W3School",
    "svgFile": "w3school.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#BD2D30",
    "description": "W3School（W3School）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "W3School",
      "W3School",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "w3school"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<g id=\"w3school\" fill=\"#BD2D30\">\n\t<path class=\"st0\" d=\"M5,27.5l6.6,43.9h7.7l15.4-31.8L39,71.4h7.7l17.6-36.2h17.6L72,45.1l-1.1,7.7c0,0,13.2-3.3,13.2,4.4\n\t\tc0,6.6-6.6,6.6-8.8,6.6c-5.5,0-8.8-2.2-9.9-3.3C59.9,67,59.9,67,59.9,67c1.1,1.1,6.6,5.5,15.4,5.5c8.8,0,17.6-4.4,17.6-17.6\n\t\tc0-8.8-8.8-11-8.8-11l11-9.9v-6.6H58.8L45.6,53.8l-3.3-26.3h-11L18.2,53.8l-3.3-26.3H5z\"/>\n</g>\n</svg>",
    "palette": [
      "#BD2D30"
    ]
  },
  {
    "id": "wikipedia",
    "slug": "wikipedia",
    "name": "维基百科",
    "enName": "Wikipedia",
    "svgFile": "wikipedia.svg",
    "category": "platform",
    "categoryName": "主流互联网平台",
    "brandColor": "#000000",
    "description": "维基百科（Wikipedia）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "维基百科",
      "Wikipedia",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "主流互联网平台",
      "wikipedia"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<g id=\"wikipedia\" fill=\"#333333\">\n\t<path d=\"M63.4,79L51.8,51.9c-4.6,8.9-9.6,18.3-13.9,27.1c0,0-2.1,0-2.1,0c-6.6-15.4-13.5-30.7-20.1-46.2\n\t\tC14.1,29,8.7,22.9,5,23c0-0.4,0-1.4,0-2h22.8v2c-2.7,0.2-7.4,1.9-6.1,4.8c3.1,7,14.6,33.8,17.7,40.6c2.1-4.2,8.1-15.4,10.6-20.1\n\t\tc-2-4-8.2-18.8-10.2-22.5c-1.4-2.5-5.1-2.7-7.9-2.8v-2l20,0v1.8c-2.7,0.1-5.4,1.1-4.1,3.7c2.7,5.6,4.3,9.6,6.8,14.7\n\t\tc0.8-1.5,4.9-9.8,6.8-14.2c1.3-2.9-0.5-4-5.4-4.1c0-0.5,0-1.4,0-1.9c6.2,0,15.6,0,17.3-0.1v1.9C70,23,66.7,24.7,65,27.3l-8.3,17.3\n\t\tc0.9,2.3,8.9,20.1,9.7,22l17.2-39.7c-1.2-3.2-5.1-3.9-6.6-4v-2l18,0.2l0,0.1l0,1.7c-3.9,0.1-6.3,2.2-7.9,5.7\n\t\tC83.6,36.7,72.6,62.3,65.3,79L63.4,79L63.4,79z M63.4,79\"/>\n</g>\n</svg>",
    "palette": [
      "#000000"
    ],
    "darkSvgFile": "wikipedia_on_dark.svg",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#CCCCCC;}\n</style>\n<g id=\"wikipedia_on_dark\">\n\t<path class=\"st0\" d=\"M63.4,79L51.8,51.9c-4.6,8.9-9.6,18.3-13.9,27.1c0,0-2.1,0-2.1,0c-6.6-15.4-13.5-30.7-20.1-46.2\n\t\tC14.1,29,8.7,22.9,5,23c0-0.4,0-1.4,0-2h22.8v2c-2.7,0.2-7.4,1.9-6.1,4.8c3.1,7,14.6,33.8,17.7,40.6c2.1-4.2,8.1-15.4,10.6-20.1\n\t\tc-2-4-8.2-18.8-10.2-22.5c-1.4-2.5-5.1-2.7-7.9-2.8v-2l20,0v1.8c-2.7,0.1-5.4,1.1-4.1,3.7c2.7,5.6,4.3,9.6,6.8,14.7\n\t\tc0.8-1.5,4.9-9.8,6.8-14.2c1.3-2.9-0.5-4-5.4-4.1c0-0.5,0-1.4,0-1.9c6.2,0,15.6,0,17.3-0.1v1.9C70,23,66.7,24.7,65,27.3l-8.3,17.3\n\t\tc0.9,2.3,8.9,20.1,9.7,22l17.2-39.7c-1.2-3.2-5.1-3.9-6.6-4v-2l18,0.2l0,0.1l0,1.7c-3.9,0.1-6.3,2.2-7.9,5.7\n\t\tC83.6,36.7,72.6,62.3,65.3,79L63.4,79L63.4,79z M63.4,79\"/>\n</g>\n</svg>"
  },
  {
    "id": "wikipedia_on_dark",
    "slug": "wikipedia_on_dark",
    "name": "维基百科（暗色模式）",
    "enName": "Wikipedia_on_dark",
    "svgFile": "wikipedia_on_dark.svg",
    "darkSvgFile": "wikipedia_on_dark.svg",
    "category": "platform",
    "categoryName": "主流互联网平台",
    "brandColor": "#CCCCCC",
    "description": "维基百科（暗色模式）（Wikipedia_on_dark）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "维基百科（暗色模式）",
      "Wikipedia_on_dark",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "主流互联网平台",
      "wikipedia_on_dark"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#CCCCCC;}\n</style>\n<g id=\"wikipedia_on_dark\">\n\t<path class=\"st0\" d=\"M63.4,79L51.8,51.9c-4.6,8.9-9.6,18.3-13.9,27.1c0,0-2.1,0-2.1,0c-6.6-15.4-13.5-30.7-20.1-46.2\n\t\tC14.1,29,8.7,22.9,5,23c0-0.4,0-1.4,0-2h22.8v2c-2.7,0.2-7.4,1.9-6.1,4.8c3.1,7,14.6,33.8,17.7,40.6c2.1-4.2,8.1-15.4,10.6-20.1\n\t\tc-2-4-8.2-18.8-10.2-22.5c-1.4-2.5-5.1-2.7-7.9-2.8v-2l20,0v1.8c-2.7,0.1-5.4,1.1-4.1,3.7c2.7,5.6,4.3,9.6,6.8,14.7\n\t\tc0.8-1.5,4.9-9.8,6.8-14.2c1.3-2.9-0.5-4-5.4-4.1c0-0.5,0-1.4,0-1.9c6.2,0,15.6,0,17.3-0.1v1.9C70,23,66.7,24.7,65,27.3l-8.3,17.3\n\t\tc0.9,2.3,8.9,20.1,9.7,22l17.2-39.7c-1.2-3.2-5.1-3.9-6.6-4v-2l18,0.2l0,0.1l0,1.7c-3.9,0.1-6.3,2.2-7.9,5.7\n\t\tC83.6,36.7,72.6,62.3,65.3,79L63.4,79L63.4,79z M63.4,79\"/>\n</g>\n</svg>",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#CCCCCC;}\n</style>\n<g id=\"wikipedia_on_dark\">\n\t<path class=\"st0\" d=\"M63.4,79L51.8,51.9c-4.6,8.9-9.6,18.3-13.9,27.1c0,0-2.1,0-2.1,0c-6.6-15.4-13.5-30.7-20.1-46.2\n\t\tC14.1,29,8.7,22.9,5,23c0-0.4,0-1.4,0-2h22.8v2c-2.7,0.2-7.4,1.9-6.1,4.8c3.1,7,14.6,33.8,17.7,40.6c2.1-4.2,8.1-15.4,10.6-20.1\n\t\tc-2-4-8.2-18.8-10.2-22.5c-1.4-2.5-5.1-2.7-7.9-2.8v-2l20,0v1.8c-2.7,0.1-5.4,1.1-4.1,3.7c2.7,5.6,4.3,9.6,6.8,14.7\n\t\tc0.8-1.5,4.9-9.8,6.8-14.2c1.3-2.9-0.5-4-5.4-4.1c0-0.5,0-1.4,0-1.9c6.2,0,15.6,0,17.3-0.1v1.9C70,23,66.7,24.7,65,27.3l-8.3,17.3\n\t\tc0.9,2.3,8.9,20.1,9.7,22l17.2-39.7c-1.2-3.2-5.1-3.9-6.6-4v-2l18,0.2l0,0.1l0,1.7c-3.9,0.1-6.3,2.2-7.9,5.7\n\t\tC83.6,36.7,72.6,62.3,65.3,79L63.4,79L63.4,79z M63.4,79\"/>\n</g>\n</svg>",
    "palette": [
      "#CCCCCC"
    ]
  },
  {
    "id": "wolframalpha",
    "slug": "wolframalpha",
    "name": "Wolfram|Alpha",
    "enName": "Wolframalpha",
    "svgFile": "wolframalpha.svg",
    "category": "tool",
    "categoryName": "数字化工具与服务",
    "brandColor": "#F16850",
    "description": "Wolfram|Alpha（Wolframalpha）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Wolfram|Alpha",
      "Wolframalpha",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "数字化工具与服务",
      "wolframalpha"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#F16850;}\n\t.st1{fill:#FD694F;}\n\t.st2{fill:#FF3413;}\n\t.st3{fill:#DC1D23;}\n\t.st4{fill:#FF9281;}\n\t.st5{fill:#FF8B79;}\n\t.st6{fill:#EF5240;}\n\t.st7{fill:#FF482C;}\n\t.st8{fill:#EC2101;}\n\t.st9{fill:#D21C22;}\n\t.st10{fill:#C90901;}\n\t.st11{fill:#B6171E;}\n\t.st12{fill:#B4151B;}\n\t.st13{fill:#E63320;}\n\t.st14{fill:#FF4527;}\n\t.st15{fill:#FD684D;}\n\t.st16{fill:#FD745C;}\n</style>\n<g id=\"wolframalpha\">\n\t<path class=\"st0\" d=\"M93.8,64l-18.7,3.9l2,18.5l-17.5-7.5L50,95l-9.6-16.1l-17.5,7.5l2-18.5L6.2,64L19,50L6.2,36l18.7-3.9l-2-18.5\n\t\tl17.5,7.5L50,5l9.6,16.1l17.5-7.5l-2,18.5L93.8,36L81,50\"/>\n\t<path class=\"st1\" d=\"M50,33.1l-9.6-12l-17.5-7.5l10.4,13.8\"/>\n\t<path class=\"st2\" d=\"M24.8,32.1L6.2,36L19,50l14.7-5.3\"/>\n\t<path class=\"st3\" d=\"M33.3,27.4L22.9,13.6l2,18.5l8.8,12.6\"/>\n\t<path class=\"st4\" d=\"M59.6,21.1L50,5l-9.6,16.1l9.6,12\"/>\n\t<path class=\"st5\" d=\"M81,50l12.8-14l-18.7-3.9l-9,12.6\"/>\n\t<path class=\"st1\" d=\"M66.1,44.7l9-12.6l2-18.5L66.7,27.4\"/>\n\t<path class=\"st6\" d=\"M66.7,27.4l10.4-13.8l-17.5,7.5l-9.6,12\"/>\n\t<path class=\"st7\" d=\"M76.9,58.3L93.8,64L81,50l-14.9-5.3\"/>\n\t<path class=\"st8\" d=\"M33.7,44.7L19,50L6.2,64l16.9-5.7\"/>\n\t<path class=\"st9\" d=\"M50,77.5V95l9.6-16.1L60,63.2\"/>\n\t<path class=\"st10\" d=\"M76.9,58.3L60,63.2l15.1,4.7L93.8,64\"/>\n\t<path class=\"st8\" d=\"M59.6,78.9l17.5,7.5l-2-18.5L60,63.2\"/>\n\t<path class=\"st11\" d=\"M23.1,58.3L6.2,64l18.7,3.9L40,63.2\"/>\n\t<path class=\"st12\" d=\"M40,63.2l0.4,15.7L50,95V77.5\"/>\n\t<path class=\"st9\" d=\"M24.8,67.9l-2,18.5l17.5-7.5L40,63.2\"/>\n\t<path class=\"st13\" d=\"M66.1,44.7l0.6-17.3L50,33.1V50\"/>\n\t<path class=\"st14\" d=\"M50,33.1l-16.7-5.7l0.4,17.3L50,50\"/>\n\t<path class=\"st4\" d=\"M40,63.2l10,14.3l10-14.3L50,50\"/>\n\t<path class=\"st15\" d=\"M50,50l10,13.2l16.9-4.9L66.1,44.7\"/>\n\t<path class=\"st16\" d=\"M33.7,44.7L23.1,58.3L40,63.2L50,50\"/>\n</g>\n</svg>",
    "palette": [
      "#F16850",
      "#FD694F",
      "#FF3413",
      "#DC1D23"
    ]
  },
  {
    "id": "youtube",
    "slug": "youtube",
    "name": "YouTube",
    "enName": "YouTube",
    "svgFile": "youtube.svg",
    "category": "platform",
    "categoryName": "主流互联网平台",
    "brandColor": "#FF0000",
    "description": "YouTube（YouTube）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "YouTube",
      "YouTube",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "主流互联网平台",
      "youtube"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#E8E0E0;}\n\t.st1{fill:#FF0000;}\n</style>\n<g id=\"youtube\">\n\t<path class=\"st0\" d=\"M65,49.1c-8.3-4.4-24.2-12.7-24.2-12.7L62,50.7C62,50.7,58.1,52.9,65,49.1L65,49.1z\"/>\n\t<path class=\"st1\" d=\"M42.3,81.5c-17.1-0.3-23-0.6-26.6-1.3c-2.4-0.5-4.6-1.6-6.1-3.2c-1.2-1.2-2.2-3-2.9-5.6\n\t\tc-0.6-2.1-0.9-3.9-1.2-8.2c-0.5-9.7-0.7-17.7,0-26.5C6,31.8,6.3,26,9.9,22.6c1.7-1.6,3.7-2.6,6-3c3.5-0.7,18.6-1.2,34.1-1.2\n\t\tc15.5,0,30.6,0.5,34.1,1.2c2.8,0.5,5.5,2.1,7,4.2c3.3,5.3,3.4,11.8,3.7,16.9c0.1,2.4,0.1,16.3,0,18.7c-0.5,8.1-1,10.9-2.2,13.9\n\t\tc-0.7,1.9-1.4,2.9-2.5,4c-1.7,1.7-3.9,2.8-6.3,3.2C69.2,81.5,56.6,81.8,42.3,81.5L42.3,81.5z M65,49.1c-8.3-4.4-16.2-8.5-24.2-12.7\n\t\tv25.3C49.3,57.1,58.2,52.8,65,49.1L65,49.1L65,49.1z\"/>\n</g>\n</svg>",
    "palette": [
      "#FF0000",
      "#E8E0E0"
    ],
    "darkSvgFile": "youtube_on_dark.svg",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#FF0000;}\n</style>\n<g id=\"youtube_on_dark\">\n\t<path d=\"M65,49.1c-8.3-4.4-24.2-12.7-24.2-12.7L62,50.7C62,50.7,58.1,52.9,65,49.1L65,49.1z\"/>\n\t<path class=\"st0\" d=\"M42.3,81.5c-17.1-0.3-23-0.6-26.6-1.3c-2.4-0.5-4.6-1.6-6.1-3.2c-1.2-1.2-2.2-3-2.9-5.6\n\t\tc-0.6-2.1-0.9-3.9-1.2-8.2c-0.5-9.7-0.7-17.7,0-26.5C6,31.8,6.3,26,9.9,22.6c1.7-1.6,3.7-2.6,6-3c3.5-0.7,18.6-1.2,34.1-1.2\n\t\tc15.5,0,30.6,0.5,34.1,1.2c2.8,0.5,5.5,2.1,7,4.2c3.3,5.3,3.4,11.8,3.7,16.9c0.1,2.4,0.1,16.3,0,18.7c-0.5,8.1-1,10.9-2.2,13.9\n\t\tc-0.7,1.9-1.4,2.9-2.5,4c-1.7,1.7-3.9,2.8-6.3,3.2C69.2,81.5,56.6,81.8,42.3,81.5L42.3,81.5z M65,49.1c-8.3-4.4-16.2-8.5-24.2-12.7\n\t\tv25.3C49.3,57.1,58.2,52.8,65,49.1L65,49.1L65,49.1z\"/>\n</g>\n</svg>"
  },
  {
    "id": "youtube_on_dark",
    "slug": "youtube_on_dark",
    "name": "YouTube（暗色模式）",
    "enName": "Youtube_on_dark",
    "svgFile": "youtube_on_dark.svg",
    "darkSvgFile": "youtube_on_dark.svg",
    "category": "platform",
    "categoryName": "主流互联网平台",
    "brandColor": "#FF0000",
    "description": "YouTube（暗色模式）（Youtube_on_dark）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "YouTube（暗色模式）",
      "Youtube_on_dark",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "主流互联网平台",
      "youtube_on_dark"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#FF0000;}\n</style>\n<g id=\"youtube_on_dark\">\n\t<path d=\"M65,49.1c-8.3-4.4-24.2-12.7-24.2-12.7L62,50.7C62,50.7,58.1,52.9,65,49.1L65,49.1z\"/>\n\t<path class=\"st0\" d=\"M42.3,81.5c-17.1-0.3-23-0.6-26.6-1.3c-2.4-0.5-4.6-1.6-6.1-3.2c-1.2-1.2-2.2-3-2.9-5.6\n\t\tc-0.6-2.1-0.9-3.9-1.2-8.2c-0.5-9.7-0.7-17.7,0-26.5C6,31.8,6.3,26,9.9,22.6c1.7-1.6,3.7-2.6,6-3c3.5-0.7,18.6-1.2,34.1-1.2\n\t\tc15.5,0,30.6,0.5,34.1,1.2c2.8,0.5,5.5,2.1,7,4.2c3.3,5.3,3.4,11.8,3.7,16.9c0.1,2.4,0.1,16.3,0,18.7c-0.5,8.1-1,10.9-2.2,13.9\n\t\tc-0.7,1.9-1.4,2.9-2.5,4c-1.7,1.7-3.9,2.8-6.3,3.2C69.2,81.5,56.6,81.8,42.3,81.5L42.3,81.5z M65,49.1c-8.3-4.4-16.2-8.5-24.2-12.7\n\t\tv25.3C49.3,57.1,58.2,52.8,65,49.1L65,49.1L65,49.1z\"/>\n</g>\n</svg>",
    "darkSvgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#FF0000;}\n</style>\n<g id=\"youtube_on_dark\">\n\t<path d=\"M65,49.1c-8.3-4.4-24.2-12.7-24.2-12.7L62,50.7C62,50.7,58.1,52.9,65,49.1L65,49.1z\"/>\n\t<path class=\"st0\" d=\"M42.3,81.5c-17.1-0.3-23-0.6-26.6-1.3c-2.4-0.5-4.6-1.6-6.1-3.2c-1.2-1.2-2.2-3-2.9-5.6\n\t\tc-0.6-2.1-0.9-3.9-1.2-8.2c-0.5-9.7-0.7-17.7,0-26.5C6,31.8,6.3,26,9.9,22.6c1.7-1.6,3.7-2.6,6-3c3.5-0.7,18.6-1.2,34.1-1.2\n\t\tc15.5,0,30.6,0.5,34.1,1.2c2.8,0.5,5.5,2.1,7,4.2c3.3,5.3,3.4,11.8,3.7,16.9c0.1,2.4,0.1,16.3,0,18.7c-0.5,8.1-1,10.9-2.2,13.9\n\t\tc-0.7,1.9-1.4,2.9-2.5,4c-1.7,1.7-3.9,2.8-6.3,3.2C69.2,81.5,56.6,81.8,42.3,81.5L42.3,81.5z M65,49.1c-8.3-4.4-16.2-8.5-24.2-12.7\n\t\tv25.3C49.3,57.1,58.2,52.8,65,49.1L65,49.1L65,49.1z\"/>\n</g>\n</svg>",
    "palette": [
      "#FF0000"
    ]
  },
  {
    "id": "zlibrary",
    "slug": "zlibrary",
    "name": "Z-Library",
    "enName": "Z-Library",
    "svgFile": "zlibrary.svg",
    "category": "platform",
    "categoryName": "主流互联网平台",
    "brandColor": "#1E88E5",
    "description": "Z-Library（Z-Library）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考",
    "tags": [
      "Z-Library",
      "Z-Library",
      "矢量Logo",
      "SVG下载",
      "高清图标",
      "主流互联网平台",
      "zlibrary"
    ],
    "svgContent": "<svg version=\"1.1\" width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\">\n<style type=\"text/css\">\n\t.st0{fill:#4AAECF;}\n\t.st1{fill:#636062;}\n\t.st2{fill:#D3D2D3;}\n</style>\n<g id=\"zlibrary\">\n\t<path class=\"st0\" d=\"M12.1,44.2H5.6l1.1-2h9.1L8.7,53.6h7.2L15,55.7c0,0-6.7,0-10,0C5,55.6,12.1,44.2,12.1,44.2z\"/>\n\t<polygon class=\"st1\" points=\"21.4,38.6 21.4,55.7 19.2,55.7 19.2,38.6 \t\"/>\n\t<path class=\"st1\" d=\"M67.4,42.8C67.4,42.8,67.4,42.8,67.4,42.8l0,1.5c-1.5-1.4-3-2-4.9-1.9c-2.1,0-3.8,1-5.2,2.6\n\t\tc-1.7,2.1-1.9,5-0.6,7.3c0.9,1.6,2.3,2.8,4,3.2c2.4,0.6,4.7,0.2,6.7-1.7v1.9c0,0,0,0.1,0.1,0.1h1.8c0,0,0.1,0,0.1-0.1V42\n\t\tc0,0,0-0.1-0.1,0L67.4,42.8z M60.3,53.1c-1-0.5-1.8-1.5-2.1-2.5c-1.2-3.9,2.2-7.3,6.1-6c1.1,0.4,2,1.2,2.5,2.2\n\t\tC68.9,51.1,64.5,55.3,60.3,53.1z\"/>\n\t<path class=\"st1\" d=\"M35.1,45.5c0-0.9,0-1.6,0-2.4c2.3-1.6,6-0.9,8.2,1.5c2.2,2.4,2.2,6.2,0.1,8.7c-2.1,2.5-5.8,3.2-8.3,1.6\n\t\tc0-0.7,0-1.5,0-2.4c1.1,0.9,2.3,1.3,3.7,1.1c1.4-0.2,2.5-0.9,3.3-2c1.2-1.7,1.1-4.1-0.3-5.7c-0.9-1-1.9-1.6-3.3-1.7\n\t\tC37.3,44.2,36.2,44.6,35.1,45.5z\"/>\n\t<path class=\"st1\" d=\"M53.7,44.3c-0.7-0.1-1.3,0-1.9,0.3c-1.3,0.6-2,1.6-2,3c0,2.4,0,8.1,0,8.1h-2V42.2l2,0.7c0,0,0,0.3,0,0.5\n\t\tc0.9-0.5,1.5-0.9,2.5-1c1-0.2,2.2,0,3.1,0.4C54.8,43.2,54.3,43.8,53.7,44.3z\"/>\n\t<path class=\"st1\" d=\"M79.2,44.3c-0.7-0.1-1.3,0-1.9,0.3c-1.3,0.6-2,1.6-2,3c0,2.4,0,8.1,0,8.1h-2V42.2l2,0.7c0,0,0,0.3,0,0.5\n\t\tc0.9-0.5,1.5-0.9,2.5-1c1-0.2,2.2,0,3.1,0.4C80.2,43.2,79.7,43.8,79.2,44.3z\"/>\n\t<path class=\"st1\" d=\"M33.9,41.7c0,4.7,0,14.2,0,14.2h-2.1V41.7C31.9,41.7,33.2,41.7,33.9,41.7z\"/>\n\t<rect x=\"31.9\" y=\"38.6\" class=\"st1\" width=\"2.1\" height=\"1.8\"/>\n\t<rect x=\"31.9\" y=\"40.8\" class=\"st1\" width=\"2.1\" height=\"0.5\"/>\n\t<polygon class=\"st1\" points=\"28.8,44.6 26.2,55.8 24.3,55.3 26.8,44.2 \t\"/>\n\t<path class=\"st1\" d=\"M92.6,42.8c0,0-3,8.3-3.6,9.7c-0.3,0-0.6,0-1,0c-0.6-1.6-3.6-9.8-3.6-9.8L82,42.2l4.6,12.6h3.8L95,42.2\n\t\tL92.6,42.8z\"/>\n\t<polygon class=\"st2\" points=\"88.8,52.3 88.2,52.3 84.9,42.9 85,42.9 87.9,50.9 86,43 86.2,42.9 88.2,51.6 87.2,42.9 87.4,42.9 \n\t\t88.4,51.9 88.4,42.9 88.6,42.9 88.6,51.9 89.5,42.9 89.7,42.9 88.8,51.6 90.6,42.9 90.8,42.9 89.1,50.9 91.9,42.8 92.1,42.9 \t\"/>\n\t<polygon class=\"st1\" points=\"89.5,55.8 89.5,61.4 88.4,60.5 87.4,61.3 87.4,55.8 \t\"/>\n\t<polygon class=\"st1\" points=\"28.9,44.3 26.9,43.8 27.4,41.9 29.3,42.3 \t\"/>\n</g>\n</svg>",
    "palette": [
      "#1E88E5",
      "#4AAECF",
      "#636062",
      "#D3D2D3"
    ]
  }
];

