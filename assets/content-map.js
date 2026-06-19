// assets/content-map.js
// Site content partitioning, keyword tags, and simple search/filter functions

const siteConfig = {
  baseUrl: "https://cn-zhcn-aoke.com",
  siteName: "澳客",
  defaultLang: "zh-CN"
};

const contentPartitions = [
  {
    id: "home",
    label: "首页",
    tags: ["澳客", "主页", "导航"],
    keywords: ["首页", "home", "welcome"],
    urlPath: "/"
  },
  {
    id: "articles",
    label: "文章",
    tags: ["澳客", "文章", "资讯"],
    keywords: ["文章", "article", "新闻", "news"],
    urlPath: "/articles"
  },
  {
    id: "products",
    label: "产品",
    tags: ["澳客", "产品", "服务"],
    keywords: ["产品", "product", "服务", "service"],
    urlPath: "/products"
  },
  {
    id: "about",
    label: "关于我们",
    tags: ["澳客", "关于", "公司"],
    keywords: ["关于", "about", "我们", "us"],
    urlPath: "/about"
  },
  {
    id: "contact",
    label: "联系",
    tags: ["澳客", "联系", "支持"],
    keywords: ["联系", "contact", "支持", "support"],
    urlPath: "/contact"
  }
];

const keywordTags = [
  { tag: "澳客", related: ["主页", "文章", "产品", "关于", "联系"] },
  { tag: "热门", related: ["文章", "产品"] },
  { tag: "最新", related: ["文章"] },
  { tag: "推荐", related: ["产品"] }
];

function searchByKeyword(allPartitions, query) {
  const lowerQuery = query.toLowerCase();
  return allPartitions.filter(partition => {
    const combined = [
      ...partition.keywords,
      ...partition.tags,
      partition.label.toLowerCase(),
      partition.id
    ];
    return combined.some(item => item.includes(lowerQuery));
  });
}

function filterByTag(allPartitions, tag) {
  return allPartitions.filter(partition =>
    partition.tags.some(t => t.toLowerCase() === tag.toLowerCase())
  );
}

function getPartitionUrl(partition) {
  const base = siteConfig.baseUrl.replace(/\/+$/, "");
  const path = partition.urlPath.startsWith("/") ? partition.urlPath : "/" + partition.urlPath;
  return base + path;
}

function getAllTags(allPartitions) {
  const tagSet = new Set();
  allPartitions.forEach(partition => {
    partition.tags.forEach(tag => tagSet.add(tag));
  });
  return Array.from(tagSet);
}

function getRelatedTags(tag) {
  const entry = keywordTags.find(k => k.tag.toLowerCase() === tag.toLowerCase());
  return entry ? entry.related : [];
}

// Example usage (uncomment to test in Node.js environment):
// console.log("Search '文章':", searchByKeyword(contentPartitions, "文章"));
// console.log("Filter by tag '澳客':", filterByTag(contentPartitions, "澳客"));
// console.log("All tags:", getAllTags(contentPartitions));
// console.log("Related tags for '澳客':", getRelatedTags("澳客"));

// Export for modular usage (if using ES modules)
export {
  siteConfig,
  contentPartitions,
  keywordTags,
  searchByKeyword,
  filterByTag,
  getPartitionUrl,
  getAllTags,
  getRelatedTags
};