export default function sitemap() {
  return [
    {
      url: "https://homeguardian.dev",
      lastModified: new Date(),
      priority: 1,
    },
    {
      url: "https://homeguardian.dev/emergency",
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: "https://homeguardian.dev/report",
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: "https://homeguardian.dev/create-report",
      lastModified: new Date(),
      priority: 0.8,
    },
  ];
}
