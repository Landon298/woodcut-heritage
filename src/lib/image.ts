// 将资源路径解析到 Vite 配置的 base 路径下。
// - 绝对 http(s) / data: / blob: URL 原样返回；
// - 以 "/" 开头的根路径（如 "/uploads/x.jpg"）会拼上 BASE_URL，
//   这样无论站点部署在根路径、GitHub Pages 子路径（/woodcut-heritage/）
//   还是本地直接打开，图片都能正确加载。
export function getAssetUrl(src?: string): string {
  if (!src) return '';
  if (/^(https?:)?\/\//i.test(src) || src.startsWith('data:') || src.startsWith('blob:')) {
    return src;
  }
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : base + '/';
  const cleanSrc = src.startsWith('/') ? src.slice(1) : src;
  return cleanBase + cleanSrc;
}
